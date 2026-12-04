import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { del, get, patch, post, put, setCsrf } from '../api';
import { TICKER, STEPS, BRAND } from '../data/content';

const Ctx = createContext(null);
const uid = (p) => `${p}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

// /sitio -> lista de productos con `avail` por sede (misma forma que usaban los componentes)
const itemsFromMenu = (menu, sedes) => {
  const by = new Map();
  for (const [sede, list] of Object.entries(menu)) {
    for (const p of list) {
      const cur = by.get(p.id) || { id: p.id, cat: p.cat, name: p.name, desc: p.desc, c: p.c, img: p.img, featured: p.featured, avail: Object.fromEntries(sedes.map((s) => [s.id, { on: false, price: 0 }])) };
      cur.avail[sede] = { on: true, price: p.price };
      by.set(p.id, cur);
    }
  }
  return [...by.values()];
};

const reviewFromAdmin = (r) => ({ id: r.id, n: r.n, sede: r.sedeName, sedeId: r.sede, stars: r.stars, t: r.t, status: r.status, reply: r.reply, src: r.src, d: r.d });

export function StoreProvider({ children }) {
  const [mode, setMode] = useState('public');
  const [state, setState] = useState({ items: [], cats: [], gallery: [], reviews: [], sedes: [], socials: [], config: {}, rating: { total: 0, promedio: 0 } });
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [log, setLog] = useState([]);
  const [summary, setSummary] = useState(null);
  const [me, setMe] = useState(null);
  const gen = useRef(0);

  const patchState = useCallback((p) => setState((s) => ({ ...s, ...p })), []);

  // ------------------------------------------------------------------ carga pública
  const loadPublic = useCallback(async () => {
    const my = ++gen.current;
    try {
      const d = await get('/sitio');
      if (my !== gen.current) return;
      const sedes = d.sedes;
      setState({
        items: itemsFromMenu(d.menu, sedes), cats: d.categorias, gallery: d.galeria,
        reviews: d.resenas.map((r) => ({ ...r, status: 'publicada' })), sedes, socials: d.redes, config: d.config, rating: d.rating,
      });
      setMode('public');
      setStatus('ready');
    } catch (e) {
      if (my === gen.current) setStatus((s) => (s === 'ready' ? s : 'error'));
    }
  }, []);

  useEffect(() => { loadPublic(); }, [loadPublic]);

  // ------------------------------------------------------------------ carga del panel
  const refreshLog = useCallback(async () => {
    try {
      const r = await get('/admin/resumen');
      setSummary(r);
      setLog(r.actividad.map((a, i) => ({ id: `${a.t}-${i}`, t: a.t, msg: a.msg })));
    } catch (e) { /* el panel sigue funcionando */ }
  }, []);

  const loadAdmin = useCallback(async (profile) => {
    ++gen.current;
    const can = (p) => profile.permisos.includes(p);
    const jobs = {
      items: can('menu.gestionar') || can('precios.gestionar') ? get('/admin/productos').then((d) => d.datos) : Promise.resolve([]),
      cats: can('categorias.gestionar') || can('menu.gestionar') ? get('/admin/categorias').then((d) => d.datos) : Promise.resolve([]),
      gallery: can('galeria.gestionar') ? get('/admin/galeria').then((d) => d.datos) : Promise.resolve([]),
      reviews: can('resenas.moderar') ? get('/admin/resenas?por_pagina=100').then((d) => d.datos.map(reviewFromAdmin)) : Promise.resolve([]),
      sedes: get('/admin/sedes').then((d) => d.datos),
      socials: can('redes.gestionar') ? get('/admin/redes').then((d) => d.datos) : Promise.resolve([]),
      config: can('configuracion.gestionar') ? get('/admin/configuracion').then((d) => d.config) : Promise.resolve({}),
    };
    const keys = Object.keys(jobs);
    const vals = await Promise.all(Object.values(jobs));
    const next = Object.fromEntries(keys.map((k, i) => [k, vals[i]]));
    setState((s) => ({ ...s, ...next }));
    setMode('admin');
    await refreshLog();
  }, [refreshLog]);

  const startSession = useCallback(async (profile, token) => {
    setCsrf(token);
    setMe(profile);
    if (!profile.debe_cambiar_password) await loadAdmin(profile);
  }, [loadAdmin]);

  const endSession = useCallback(() => {
    setCsrf(null);
    setMe(null);
    setLog([]);
    setSummary(null);
    loadPublic();
  }, [loadPublic]);

  // ------------------------------------------------------------------ helpers de actualización
  const after = useCallback(() => { refreshLog(); }, [refreshLog]);
  const replace = (list, item, key = 'id') => (list.some((x) => x[key] === item[key]) ? list.map((x) => (x[key] === item[key] ? item : x)) : [item, ...list]);

  // ------------------------------------------------------------------ productos
  const saveItem = useCallback(async (form, file) => {
    const sedeSlugs = state.sedes.map((s) => s.id);
    const disponibilidad = Object.fromEntries(sedeSlugs.map((s) => [s, { disponible: !!form.avail[s]?.on, precio: Math.round(Number(form.avail[s]?.price) || 0) }]));
    const datos = { nombre: form.name, descripcion: form.desc, categoria: form.cat, color: form.c, destacado: !!form.featured, disponibilidad };
    if (form.removeImg) datos.quitar_foto = true;
    const fd = new FormData();
    fd.append('datos', JSON.stringify(datos));
    if (file) fd.append('foto', file, file.name || 'foto.jpg');
    const saved = form.isNew ? await post('/admin/productos', fd) : await put(`/admin/productos/${form.id}`, fd);
    setState((s) => ({ ...s, items: replace(s.items, saved) }));
    after();
    return saved;
  }, [state.sedes, after]);

  const removeItem = useCallback(async (id) => {
    await del(`/admin/productos/${id}`);
    setState((s) => ({ ...s, items: s.items.filter((i) => i.id !== id) }));
    after();
  }, [after]);

  const setAvail = useCallback(async (id, sede, p) => {
    const before = state.items;
    setState((s) => ({ ...s, items: s.items.map((i) => (i.id === id ? { ...i, avail: { ...i.avail, [sede]: { ...i.avail[sede], ...p } } } : i)) }));
    try {
      const saved = await patch(`/admin/productos/${id}/sedes/${sede}`, { ...(p.on !== undefined ? { disponible: p.on } : {}), ...(p.price !== undefined ? { precio: p.price } : {}) });
      setState((s) => ({ ...s, items: replace(s.items, saved) }));
      after();
    } catch (e) {
      setState((s) => ({ ...s, items: before }));
      throw e;
    }
  }, [state.items, after]);

  const copyMenu = useCallback(async (from, to) => {
    await post('/admin/menu/copiar', { desde: from, hasta: to });
    const d = await get('/admin/productos');
    patchState({ items: d.datos });
    after();
  }, [after, patchState]);

  // ------------------------------------------------------------------ categorías
  const addCat = useCallback(async (name, icon) => {
    const c = await post('/admin/categorias', { nombre: name, icono: icon });
    setState((s) => ({ ...s, cats: [...s.cats, c] }));
    after();
    return c.id;
  }, [after]);

  const updateCat = useCallback(async (id, p) => {
    const c = await put(`/admin/categorias/${id}`, { ...(p.name !== undefined ? { nombre: p.name } : {}), ...(p.icon !== undefined ? { icono: p.icon } : {}) });
    setState((s) => ({ ...s, cats: s.cats.map((x) => (x.id === id ? c : x)) }));
    after();
  }, [after]);

  const moveCat = useCallback(async (id, dir) => {
    const d = await post(`/admin/categorias/${id}/mover`, { dir });
    patchState({ cats: d.datos });
    after();
  }, [after, patchState]);

  const removeCat = useCallback(async (id) => {
    await del(`/admin/categorias/${id}`);
    setState((s) => ({ ...s, cats: s.cats.filter((c) => c.id !== id) }));
    after();
  }, [after]);

  // ------------------------------------------------------------------ galería
  const addPhotos = useCallback(async (files) => {
    const fd = new FormData();
    fd.append('datos', '{}');
    files.forEach((f) => fd.append('fotos[]', f, f.name || 'foto.jpg'));
    const d = await post('/admin/galeria', fd);
    setState((s) => ({ ...s, gallery: [...s.gallery, ...d.datos] }));
    after();
    return d.datos.length;
  }, [after]);

  const removePhoto = useCallback(async (id) => {
    await del(`/admin/galeria/${id}`);
    setState((s) => ({ ...s, gallery: s.gallery.filter((p) => p.id !== id) }));
    after();
  }, [after]);

  const setPhotoAlt = useCallback(async (id, alt) => {
    const p = await put(`/admin/galeria/${id}`, { alt });
    setState((s) => ({ ...s, gallery: s.gallery.map((x) => (x.id === id ? p : x)) }));
  }, []);

  // ------------------------------------------------------------------ reseñas
  const slugOfSedeName = useCallback((name) => state.sedes.find((s) => s.name === name)?.id, [state.sedes]);

  const saveReview = useCallback(async (r) => {
    const body = { nombre: r.n, estrellas: r.stars, comentario: r.t, estado: r.status, respuesta: r.reply || '' };
    const saved = r.isNew ? await post('/admin/resenas', { ...body, sede: slugOfSedeName(r.sede) }) : await put(`/admin/resenas/${r.id}`, body);
    setState((s) => ({ ...s, reviews: replace(s.reviews, reviewFromAdmin(saved)) }));
    after();
  }, [slugOfSedeName, after]);

  const setReviewStatus = useCallback(async (id, estado) => {
    const saved = await patch(`/admin/resenas/${id}/estado`, { estado });
    setState((s) => ({ ...s, reviews: replace(s.reviews, reviewFromAdmin(saved)) }));
    after();
  }, [after]);

  const removeReview = useCallback(async (id) => {
    await del(`/admin/resenas/${id}`);
    setState((s) => ({ ...s, reviews: s.reviews.filter((x) => x.id !== id) }));
    after();
  }, [after]);

  /** Reseña de un cliente desde el sitio público. */
  const submitReview = useCallback(async (r) => {
    const d = await post('/resenas', { nombre: r.n, sede: r.sede, estrellas: r.stars, comentario: r.t, web: r.web || '' });
    if (d.estado === 'publicada') await loadPublic();
    return d.estado;
  }, [loadPublic]);

  // ------------------------------------------------------------------ sedes y redes
  const sedeOf = useCallback((id) => state.sedes.find((s) => s.id === id), [state.sedes]);

  const updateSede = useCallback(async (id, p) => {
    const saved = await put(`/admin/sedes/${id}`, { nombre: p.name, direccion: p.address, whatsapp: p.wa, telefono: p.tel || '' });
    setState((s) => ({ ...s, sedes: s.sedes.map((x) => (x.id === id ? saved : x)) }));
    after();
  }, [after]);

  const saveSocial = useCallback(async (s) => {
    const saved = s.isNew ? await post('/admin/redes', { tipo: s.kind, valor: s.raw }) : await put(`/admin/redes/${s.id}`, { tipo: s.kind, valor: s.raw });
    setState((st) => ({ ...st, socials: replace(st.socials, saved) }));
    after();
  }, [after]);

  const removeSocial = useCallback(async (id) => {
    await del(`/admin/redes/${id}`);
    setState((s) => ({ ...s, socials: s.socials.filter((x) => x.id !== id) }));
    after();
  }, [after]);

  const toggleSocial = useCallback(async (id) => {
    const cur = state.socials.find((x) => x.id === id);
    const saved = await put(`/admin/redes/${id}`, { activa: !cur.on });
    setState((s) => ({ ...s, socials: s.socials.map((x) => (x.id === id ? saved : x)) }));
    after();
  }, [state.socials, after]);

  const config = useMemo(() => ({
    ticker: state.config.ticker || TICKER,
    steps: state.config.pasos_como_pedir || STEPS,
    brand: { name: state.config.marca_nombre || BRAND.name, tagline: state.config.marca_eslogan || BRAND.tagline },
    raw: state.config,
  }), [state.config]);

  const value = useMemo(() => ({
    ...state, config, mode, status, log, summary, me, sedeOf, uid,
    loadPublic, startSession, endSession, loadAdmin, refreshLog, setMe, patchState,
    saveItem, removeItem, setAvail, copyMenu, addCat, updateCat, moveCat, removeCat,
    addPhotos, removePhoto, setPhotoAlt, saveReview, setReviewStatus, removeReview, submitReview,
    updateSede, saveSocial, removeSocial, toggleSocial,
  }), [state, config, mode, status, log, summary, me, sedeOf, loadPublic, startSession, endSession, loadAdmin, refreshLog, patchState,
    saveItem, removeItem, setAvail, copyMenu, addCat, updateCat, moveCat, removeCat, addPhotos, removePhoto, setPhotoAlt,
    saveReview, setReviewStatus, removeReview, submitReview, updateSede, saveSocial, removeSocial, toggleSocial]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
