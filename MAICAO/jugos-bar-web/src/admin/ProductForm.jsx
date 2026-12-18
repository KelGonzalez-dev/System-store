import { useRef, useState } from 'react';
import { sized } from '../data/content';
import { useStore } from '../hooks/useStore';
import { Icon } from '../components/Icons';
import { Field, Modal, Switch, inputCls, useAct } from './ui';
import { shrinkToFile } from './imageUtil';

const blank = (cats, sedes, sede) => ({
  isNew: true,
  file: null,
  removeImg: false,
  cat: cats[0]?.id || '',
  name: '',
  desc: '',
  c: '#85c223',
  img: '',
  featured: false,
  avail: Object.fromEntries(sedes.map((s) => [s.id, { on: s.id === sede, price: 8000 }])),
});

export default function ProductForm({ item, defaultSede, onClose }) {
  const { cats, sedes, saveItem } = useStore();
  const ordered = [...sedes].sort((a, b) => (a.id === defaultSede ? -1 : b.id === defaultSede ? 1 : 0));
  const act = useAct();
  // Si el producto no tiene registro en alguna sede (pasa con los productos que solo existen en Boscán), se muestra apagado con precio 0 en vez de romper el formulario
  const [f, setF] = useState(() => {
    if (!item) return blank(cats, sedes, defaultSede);
    const copy = JSON.parse(JSON.stringify(item));
    copy.avail = Object.fromEntries(sedes.map((s) => [s.id, { on: false, price: 0, ...(copy.avail && copy.avail[s.id]) }]));
    return { ...copy, isNew: false, file: null, removeImg: false };
  });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const file = useRef(null);

  const set = (patch) => setF((v) => ({ ...v, ...patch }));
  const setAv = (sede, patch) => setF((v) => ({ ...v, avail: { ...v.avail, [sede]: { ...v.avail[sede], ...patch } } }));

  const pick = async (e) => {
    const fl = e.target.files && e.target.files[0];
    if (!fl) return;
    setBusy(true);
    try { const file = await shrinkToFile(fl, 1000); set({ file, img: URL.createObjectURL(file), removeImg: false }); setErr(''); } catch (x) { setErr('No se pudo leer la imagen'); }
    setBusy(false);
    e.target.value = '';
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (!f.name.trim()) return setErr('Escribe el nombre del producto');
    if (!f.cat) return setErr('Elige una categoría');
    if (!sedes.some((s) => f.avail[s.id].on)) return setErr('Activa el producto en al menos una sede');
    const bad = sedes.find((s) => f.avail[s.id].on && !(Number(f.avail[s.id].price) >= 100));
    if (bad) return setErr(`Revisa el precio de ${bad.name} (mínimo $100)`);
    setErr('');
    const out = {
      ...f,
      name: f.name.trim(),
      desc: f.desc.trim(),
      featured: f.featured && !!f.img,
      avail: Object.fromEntries(sedes.map((s) => [s.id, { on: f.avail[s.id].on, price: Math.round(Number(f.avail[s.id].price) || 0) }])),
    };
    setBusy(true);
    const res = await act(() => saveItem(out, f.file), item ? 'Producto actualizado' : 'Producto creado');
    setBusy(false);
    if (res.ok) onClose();
    else setErr(res.e?.message || 'No se pudo guardar');
  };

  return (
    <Modal open onClose={onClose} wide title={item ? 'Editar producto' : 'Nuevo producto'}
      action={<button type="submit" form="pform" disabled={busy} className="btn btn-green px-5 py-2.5 text-[12px]">{busy ? 'Guardando' : item ? 'Guardar' : 'Crear'}</button>}
      footer={<><button type="button" className="btn btn-line" onClick={onClose}>Cancelar</button><button type="submit" form="pform" disabled={busy} className="btn btn-green">{busy ? 'Guardando…' : item ? 'Guardar cambios' : 'Crear producto'}</button></>}>
      <form id="pform" onSubmit={submit} className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <Field label="Nombre"><input value={f.name} onChange={(e) => set({ name: e.target.value })} placeholder="Ej: Jugo de mango" className={inputCls} autoFocus /></Field>
          <Field label="Descripción"><textarea value={f.desc} onChange={(e) => set({ desc: e.target.value })} rows={3} placeholder="Qué lleva, cómo se sirve..." className={`${inputCls} resize-none`} /></Field>
          <div className="grid grid-cols-[1fr_auto] gap-3">
            <Field label="Categoría">
              <select value={f.cat} onChange={(e) => set({ cat: e.target.value })} className={inputCls}>
                {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </Field>
            <Field label="Color"><input type="color" value={f.c} onChange={(e) => set({ c: e.target.value })} className="h-[50px] w-16 cursor-pointer rounded-xl border-2 border-fg/10 bg-fg/5 p-1" aria-label="Color del producto" /></Field>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-fg/10 p-4">
            <div>
              <p className="font-bold">Destacado en la página principal</p>
              <p className="text-xs text-fg/50">{f.img ? 'Aparece en el hero y en Favoritos' : 'Requiere una foto'}</p>
            </div>
            <Switch on={f.featured && !!f.img} disabled={!f.img} onChange={(v) => set({ featured: v })} label="Destacado" />
          </div>
        </div>

        <div className="space-y-4">
          <Field label="Foto del producto">
            <div className="flex items-center gap-4">
              <div className="grid h-28 w-28 shrink-0 place-items-center overflow-hidden rounded-2xl border-2 border-dashed border-fg/20 bg-fg/5">
                {f.img ? <img src={sized(f.img, 300)} alt="Vista previa" className="h-full w-full object-cover" /> : <Icon name="image" className="h-8 w-8 text-fg/30" />}
              </div>
              <div className="flex flex-col gap-2">
                <button type="button" onClick={() => file.current && file.current.click()} className="btn btn-line px-4 py-2.5 text-[12px]" disabled={busy}><Icon name="upload" className="h-4 w-4" />{busy ? 'Cargando' : 'Subir foto'}</button>
                {f.img && <button type="button" onClick={() => set({ img: '', file: null, removeImg: !!(item && item.img), featured: false })} className="text-left text-sm font-bold text-fg/55 hover:text-fg">Quitar foto</button>}
                <input ref={file} type="file" accept="image/*" onChange={pick} className="hidden" />
              </div>
            </div>
          </Field>

          <div>
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-[.16em] text-fg/55">Disponibilidad y precio por sede</span>
            <ul className="space-y-2">
              {ordered.map((s) => {
                const a = f.avail[s.id];
                return (
                  <li key={s.id} className={`flex items-center gap-3 rounded-2xl border p-3 transition-colors ${a.on ? 'border-brand/50 bg-brand/5' : 'border-fg/10'}`}>
                    <Switch on={a.on} onChange={(v) => setAv(s.id, { on: v })} label={`Disponible en ${s.name}`} />
                    <span className="min-w-0 flex-1 text-sm font-bold"><span className="block truncate">{s.name}</span>{s.id === defaultSede && <span className="mt-0.5 inline-block rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">Editando</span>}</span>
                    <label className="flex items-center gap-1 rounded-xl bg-fg/5 px-3">
                      <span className="text-fg/50">$</span>
                      <input type="number" min="0" step="500" inputMode="numeric" value={a.price} disabled={!a.on} onChange={(e) => setAv(s.id, { price: e.target.value })} aria-label={`Precio en ${s.name}`} className="w-24 bg-transparent py-2.5 text-right text-[16px] font-bold tabular-nums focus:outline-none disabled:opacity-40" />
                    </label>
                  </li>
                );
              })}
            </ul>
            <p className="mt-2 text-xs text-fg/45">Cada sede tiene su propio menú y su propio precio. Puedes activar este producto en otras sedes desde aquí.</p>
          </div>
        </div>
        {err && <p className="shake rounded-xl bg-red-500/15 px-4 py-3 text-sm font-bold text-red-500 md:col-span-2" role="alert">{err}</p>}
      </form>
    </Modal>
  );
}
