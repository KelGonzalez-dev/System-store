import { useCallback, useEffect, useState } from 'react';
import { get, post, ApiError } from '../api';
import { useStore } from '../hooks/useStore';
import { go } from '../router';
import Logo, { Mark } from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';
import { Icon } from '../components/Icons';
import { ToastProvider, inputCls } from '../admin/ui';
import Dashboard from '../admin/Dashboard';
import Products from '../admin/Products';
import Categories from '../admin/Categories';
import GalleryAdmin from '../admin/GalleryAdmin';
import Reviews from '../admin/Reviews';
import SedesAdmin from '../admin/SedesAdmin';
import SocialsAdmin from '../admin/SocialsAdmin';
import Pedidos from '../admin/Pedidos';
import Usuarios from '../admin/Usuarios';
import Seguridad, { PasswordForm } from '../admin/Seguridad';

const BOOT_STEPS = ['Verificando acceso', 'Cargando productos', 'Preparando el panel'];

function Boot({ onDone }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t1 = setTimeout(() => setN(1), reduce ? 100 : 650);
    const t2 = setTimeout(() => setN(2), reduce ? 200 : 1300);
    const t3 = setTimeout(onDone, reduce ? 300 : 2000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);
  return (
    <div className="lt-green fixed inset-0 z-[92] grid place-items-center bg-s1 text-fg" role="status" aria-live="polite" aria-label="Cargando panel">
      <div className="flex flex-col items-center px-6">
        <svg viewBox="0 0 120 150" className="h-40 w-auto" fill="none" aria-hidden="true">
          <defs><clipPath id="bootcup"><path d="M22 40h76l-9 90a10 10 0 0 1-10 9H41a10 10 0 0 1-10-9L22 40Z" /></clipPath></defs>
          <path d="M22 40h76l-9 90a10 10 0 0 1-10 9H41a10 10 0 0 1-10-9L22 40Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
          <g clipPath="url(#bootcup)"><rect className="boot-liquid" x="10" y="36" width="100" height="110" fill="currentColor" opacity=".92" /></g>
          <g className="boot-straw"><path d="M70 8 82 -4" stroke="currentColor" strokeWidth="0" /><path d="M64 80 86 14c1.5-4 5-6 9-5" stroke="var(--knock)" strokeWidth="14" strokeLinecap="round" /><path d="M64 80 86 14c1.5-4 5-6 9-5" stroke="currentColor" strokeWidth="7" strokeLinecap="round" /></g>
        </svg>
        <p className="mt-6 font-display text-3xl font-extrabold uppercase sm:text-4xl">Panel administrativo</p>
        <p key={n} className="fade-up mt-2 text-sm font-bold uppercase tracking-[.22em] text-fg/70">{BOOT_STEPS[n]}</p>
        <div className="mt-6 h-1.5 w-56 overflow-hidden rounded-full bg-fg/20"><div className="boot-bar h-full rounded-full bg-fg" /></div>
      </div>
    </div>
  );
}


const shell = 'lt-green relative grid min-h-screen place-items-center overflow-hidden bg-s1 px-5 py-10 text-fg';
const card = 'pop-in relative z-10 w-full max-w-sm rounded-[2rem] bg-white p-7 text-ink shadow-[0_30px_70px_-20px_rgba(0,0,0,.5)] sm:p-9';
const inCls = `${inputCls} !border-ink/10 !bg-ink/5 !text-ink placeholder:!text-ink/35`;

function Login({ onOk, notice }) {
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [code, setCode] = useState('');
  const [need2fa, setNeed2fa] = useState(false);
  const [err, setErr] = useState(notice || '');
  const [busy, setBusy] = useState(false);
  const [shake, setShake] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setErr('');
    try {
      const d = await post('/auth/login', { usuario: u.trim(), password: p, ...(need2fa ? { codigo: code.trim() } : {}) });
      onOk(d);
    } catch (x) {
      if (x instanceof ApiError && x.data?.requiere_2fa) { setNeed2fa(true); setErr(code ? x.message : ''); }
      else setErr(x.message);
      setShake(true);
      setBusy(false);
    }
  };

  return (
    <main className={shell}>
      <div className="hero-glow absolute inset-0 -z-0" />
      <div className="absolute right-4 top-4 z-10 flex gap-2"><ThemeToggle onGreen /></div>
      <form onSubmit={submit} className={`${card} ${shake ? 'shake' : ''}`} onAnimationEnd={() => setShake(false)}>
        <div className="mx-auto w-40"><Logo tone="color" className="h-auto w-full" /></div>
        <h1 className="mt-6 text-center font-display text-3xl font-extrabold uppercase">Acceso privado</h1>
        <p className="mt-1 text-center text-sm text-ink/55">Solo personal autorizado</p>
        <div className="mt-6 space-y-3">
          <input value={u} onChange={(e) => setU(e.target.value)} placeholder="Usuario" autoComplete="username" autoCapitalize="none" spellCheck={false} aria-label="Usuario" disabled={need2fa} className={inCls} autoFocus />
          <input value={p} onChange={(e) => setP(e.target.value)} type="password" placeholder="Contraseña" autoComplete="current-password" aria-label="Contraseña" disabled={need2fa} className={inCls} />
          {need2fa && (
            <div className="fade-up">
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Código de verificación" inputMode="numeric" autoComplete="one-time-code" aria-label="Código de verificación" className={`${inCls} text-center font-mono text-xl tracking-widest`} autoFocus />
              <p className="mt-2 text-center text-xs text-ink/55">Abre tu app de autenticación e ingresa el código de 6 dígitos (o un código de respaldo).</p>
            </div>
          )}
        </div>
        {err && <p className="mt-3 text-sm font-bold text-red-600" role="alert">{err}</p>}
        <button type="submit" disabled={busy || !u || !p || (need2fa && !code)} className="btn btn-dark mt-5 w-full py-4 disabled:opacity-60"><Icon name="lock" className="h-4 w-4" />{busy ? 'Verificando…' : need2fa ? 'Verificar' : 'Ingresar'}</button>
        <div className="mt-4 flex items-center justify-between text-sm font-bold text-ink/55">
          <button type="button" onClick={() => go('#inicio')} className="transition-colors hover:text-ink">Volver al sitio</button>
          {need2fa && <button type="button" onClick={() => { setNeed2fa(false); setCode(''); setErr(''); }} className="transition-colors hover:text-ink">Cambiar usuario</button>}
        </div>
      </form>
    </main>
  );
}

function ForcePassword({ onDone, onLogout }) {
  return (
    <main className={shell}>
      <div className="hero-glow absolute inset-0 -z-0" />
      <div className={`${card} max-w-md`}>
        <h1 className="text-center font-display text-3xl font-extrabold uppercase">Crea tu contraseña</h1>
        <p className="mt-1 mb-5 text-center text-sm text-ink/60">Por seguridad debes cambiar la contraseña temporal antes de continuar.</p>
        <div className="text-fg [&_label>span]:text-ink/60 [&_input]:!border-ink/10 [&_input]:!bg-ink/5 [&_input]:!text-ink"><PasswordForm forced onDone={onDone} /></div>
        <button type="button" onClick={onLogout} className="mx-auto mt-4 block text-sm font-bold text-ink/55 transition-colors hover:text-ink">Cerrar sesión</button>
      </div>
    </main>
  );
}

const ROL = { superadmin: 'Superadministrador', administrador: 'Administrador', editor: 'Editor' };

function Panel({ onLogout }) {
  const { me, sedes } = useStore();
  const [tab, setTab] = useState('resumen');
  const [sede, setSede] = useState(null);
  const can = (...p) => p.some((x) => me.permisos.includes(x));

  const GROUPS = [
    ['General', [['resumen', 'Resumen', 'grid', can('resumen.ver')]]],
    ['Contenido', [['menu', 'Menú por sede', 'tag', can('menu.gestionar', 'precios.gestionar')], ['categorias', 'Categorías', 'list', can('categorias.gestionar')], ['galeria', 'Galería', 'image', can('galeria.gestionar')], ['resenas', 'Reseñas', 'star', can('resenas.moderar')]]],
    ['Negocio', [['pedidos', 'Pedidos', 'bag', can('pedidos.ver')], ['sedes', 'Sedes y contactos', 'phone', can('sedes.gestionar')], ['redes', 'Redes sociales', 'link', can('redes.gestionar')]]],
    ['Cuenta', [['usuarios', 'Usuarios', 'eye', can('usuarios.gestionar')], ['seguridad', 'Seguridad', 'lock', true]]],
  ].map(([g, l]) => [g, l.filter((t) => t[3])]).filter(([, l]) => l.length);
  const TABS = GROUPS.flatMap(([, l]) => l);

  useEffect(() => { window.scrollTo(0, 0); }, [tab, sede]);
  useEffect(() => { if (tab === 'menu' && !sede && sedes.length === 1) setSede(sedes[0].id); }, [tab, sede, sedes]);
  useEffect(() => { if (!TABS.some((t) => t[0] === tab)) setTab(TABS[0][0]); }, []); // eslint-disable-line

  const goTab = (id, sedeId) => {
    if (id === 'menu') setSede(sedeId || (sedes.length === 1 ? sedes[0].id : null));
    setTab(id);
  };

  const who = `${me.nombre} · ${ROL[me.rol] || me.rol}${me.sede ? ` · ${sedes.find((s) => s.id === me.sede)?.name || ''}` : ''}`;

  return (
    <div className="min-h-screen bg-s1 text-fg lg:flex">
      <aside className="lt-green hidden w-64 shrink-0 flex-col border-r border-fg/10 bg-s2 lg:flex lg:sticky lg:top-0 lg:h-screen">
        <div className="px-6 pt-7"><Logo className="h-14 w-auto text-fg" /></div>
        <div className="h-5" />
        <nav className="mt-3 flex-1 space-y-4 overflow-y-auto px-3" aria-label="Panel">
          {GROUPS.map(([g, list]) => (
            <div key={g}>
              <p className="mb-1 px-4 text-[11px] font-bold uppercase tracking-[.22em] text-fg/45">{g}</p>
              <div className="space-y-1">
                {list.map(([id, l, ic]) => (
                  <button key={id} type="button" onClick={() => goTab(id)} aria-current={tab === id ? 'page' : undefined} className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left font-bold transition-[background-color,color,transform] duration-300 active:scale-[.98] ${tab === id ? 'bg-fg/15 text-fg' : 'text-fg/70 hover:bg-fg/10 hover:text-fg'}`}>
                    <Icon name={ic} className="h-5 w-5" />{l}
                    {tab === id && <span className="ml-auto h-2 w-2 rounded-full bg-acc" />}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="space-y-2 p-4">
          <button type="button" onClick={() => go('#inicio')} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-bold text-fg/70 transition-colors hover:bg-fg/10 hover:text-fg"><Icon name="eye" className="h-5 w-5" />Ver sitio</button>
          <button type="button" onClick={onLogout} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-bold text-fg/70 transition-colors hover:bg-fg/10 hover:text-fg"><Icon name="logout" className="h-5 w-5" />Cerrar sesión</button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 border-b border-fg/10 bg-s1/90 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-8">
            <div className="flex items-center gap-3 lg:hidden"><Mark className="h-9 w-auto" /><span className="font-display text-xl font-extrabold uppercase">Panel</span></div>
            <span className="hidden items-center gap-2 rounded-full bg-brand/15 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-acc sm:inline-flex"><span className="dot-live" />{who}</span>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button type="button" onClick={() => go('#inicio')} className="btn btn-line hidden py-2.5 sm:inline-flex lg:hidden">Ver sitio</button>
              <button type="button" onClick={onLogout} aria-label="Cerrar sesión" className="grid h-11 w-11 place-items-center rounded-full border border-fg/20 transition-colors hover:border-brand hover:text-acc lg:hidden"><Icon name="logout" className="h-5 w-5" /></button>
            </div>
          </div>
          <nav className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3 lg:hidden" aria-label="Panel móvil">
            {TABS.map(([id, l]) => (
              <button key={id} type="button" onClick={() => goTab(id)} aria-current={tab === id ? 'page' : undefined} className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-[background-color,color] duration-300 ${tab === id ? 'bg-brand text-ink' : 'bg-fg/5 text-fg/70'}`}>{l}</button>
            ))}
          </nav>
        </header>

        <main key={tab} className="fade-up px-4 py-6 pb-24 sm:px-8 sm:py-8">
          {tab === 'resumen' && <Dashboard go={goTab} />}
          {tab === 'menu' && <Products sede={sede} setSede={setSede} />}
          {tab === 'categorias' && <Categories />}
          {tab === 'galeria' && <GalleryAdmin />}
          {tab === 'resenas' && <Reviews />}
          {tab === 'pedidos' && <Pedidos />}
          {tab === 'sedes' && <SedesAdmin />}
          {tab === 'redes' && <SocialsAdmin />}
          {tab === 'usuarios' && <Usuarios />}
          {tab === 'seguridad' && <Seguridad />}
        </main>
      </div>
    </div>
  );
}

export default function Admin() {
  const store = useStore();
  const { startSession, endSession, me, setMe, loadAdmin } = store;
  const [stage, setStage] = useState('check'); // check | login | force | boot | panel
  const [notice, setNotice] = useState('');
  const [animDone, setAnimDone] = useState(false);
  const [dataReady, setDataReady] = useState(false);
  const onBootDone = useCallback(() => setAnimDone(true), []);

  const enter = useCallback(async (profile, csrf) => {
    try {
      await startSession(profile, csrf);
      setDataReady(true);
      setStage(profile.debe_cambiar_password ? 'force' : 'boot');
    } catch (e) {
      setNotice(e.message);
      endSession();
      setStage('login');
    }
  }, [startSession, endSession]);

  // ¿ya hay una sesión abierta? (recarga de página)
  useEffect(() => {
    let dead = false;
    get('/auth/me', { admin: false })
      .then((d) => { if (!dead) enter(d.usuario, d.csrf); })
      .catch(() => { if (!dead) setStage('login'); });
    return () => { dead = true; };
  }, []); // eslint-disable-line

  useEffect(() => {
    const onUnauth = () => { endSession(); setNotice('Tu sesión venció. Ingresa de nuevo.'); setAnimDone(false); setDataReady(false); setStage('login'); };
    window.addEventListener('jb:unauth', onUnauth);
    return () => window.removeEventListener('jb:unauth', onUnauth);
  }, [endSession]);

  const logout = async () => {
    try { await post('/auth/logout'); } catch (e) { /* igual se cierra en el cliente */ }
    endSession();
    setAnimDone(false);
    setDataReady(false);
    setNotice('');
    setStage('login');
    go('#inicio');
  };

  if (stage === 'check') return <main className={shell}><div className="hero-glow absolute inset-0" /><p className="relative z-10 font-bold" role="status">Verificando acceso…</p></main>;
  if (stage === 'login') return <Login notice={notice} onOk={(d) => { setNotice(''); enter(d.usuario, d.csrf); }} />;
  if (stage === 'force')
    return <ForcePassword onLogout={logout} onDone={async () => {
      const next = { ...me, debe_cambiar_password: false };
      try { await loadAdmin(next); setMe(next); setStage('boot'); } catch (e) { setNotice(e.message); setStage('login'); }
    }} />;
  if (stage === 'boot' && !(animDone && dataReady)) return <Boot onDone={onBootDone} />;
  return <ToastProvider><Panel onLogout={logout} /></ToastProvider>;
}
