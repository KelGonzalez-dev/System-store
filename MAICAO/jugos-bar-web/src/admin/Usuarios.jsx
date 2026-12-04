import { useCallback, useEffect, useState } from 'react';
import { get, post, put } from '../api';
import { useStore } from '../hooks/useStore';
import { Icon } from '../components/Icons';
import { Confirm, Field, Modal, Switch, inputCls, useAct } from './ui';

const ROLES = { admin: 'Administrador', editor: 'Editor de menú' };
const ago = (t) => (t ? new Date(t).toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Nunca');

function NewUser({ roles, sedes, onClose, onCreated }) {
  const act = useAct();
  const [f, setF] = useState({ usuario: '', email: '', nombre: '', rol: 'editor', sede: '', password: '' });
  const [err, setErr] = useState('');
  const [made, setMade] = useState(null);
  const set = (p) => setF((v) => ({ ...v, ...p }));

  const submit = async (e) => {
    e.preventDefault();
    const body = { usuario: f.usuario.trim().toLowerCase(), email: f.email.trim(), nombre: f.nombre.trim(), rol: f.rol, sede: f.sede || null, ...(f.password ? { password: f.password } : {}) };
    const r = await act(() => post('/admin/usuarios', body));
    if (r.ok) { setMade(r.r); onCreated(); } else setErr(r.e?.message);
  };

  return (
    <Modal open onClose={onClose} title={made ? 'Usuario creado' : 'Nuevo usuario'} footer={made ? <button type="button" className="btn btn-green" onClick={onClose}>Listo</button> : <><button type="button" className="btn btn-line" onClick={onClose}>Cancelar</button><button type="submit" form="uform" className="btn btn-green">Crear</button></>}>
      {made ? (
        <div className="space-y-3">
          <p>Entrega estos datos por un canal seguro. Deberá cambiar la contraseña al ingresar.</p>
          <p className="rounded-xl bg-fg/5 p-4 font-mono text-sm">Usuario: <b>{made.usuario}</b>{made.password_temporal && <><br />Contraseña temporal: <b className="select-all">{made.password_temporal}</b></>}</p>
          {made.password_temporal && <p className="text-sm font-bold text-amber-500">No se volverá a mostrar.</p>}
        </div>
      ) : (
        <form id="uform" onSubmit={submit} className="space-y-4">
          <Field label="Nombre completo"><input value={f.nombre} onChange={(e) => set({ nombre: e.target.value })} className={inputCls} autoFocus /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Usuario" hint="Minúsculas, números, punto o guion."><input value={f.usuario} onChange={(e) => set({ usuario: e.target.value })} autoCapitalize="none" className={inputCls} /></Field>
            <Field label="Correo"><input type="email" value={f.email} onChange={(e) => set({ email: e.target.value })} className={inputCls} /></Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Rol"><select value={f.rol} onChange={(e) => set({ rol: e.target.value })} className={inputCls}>{roles.map((r) => <option key={r.codigo} value={r.codigo}>{r.nombre}</option>)}</select></Field>
            <Field label="Limitar a una sede" hint="Solo verá y editará esa sede."><select value={f.sede} onChange={(e) => set({ sede: e.target.value })} className={inputCls}><option value="">Todas las sedes</option>{sedes.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></Field>
          </div>
          <Field label="Contraseña inicial (opcional)" hint="Si la dejas vacía, se genera una segura."><input type="text" value={f.password} onChange={(e) => set({ password: e.target.value })} autoComplete="off" className={inputCls} /></Field>
          {err && <p className="shake rounded-xl bg-red-500/15 px-4 py-3 text-sm font-bold text-red-500" role="alert">{err}</p>}
        </form>
      )}
    </Modal>
  );
}

export default function Usuarios() {
  const { sedes, me } = useStore();
  const act = useAct();
  const [data, setData] = useState({ datos: [], roles: [] });
  const [neu, setNeu] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const [tmp, setTmp] = useState(null);

  const load = useCallback(async () => { const r = await act(() => get('/admin/usuarios')); if (r.ok) setData(r.r); }, [act]);
  useEffect(() => { load(); }, []); // eslint-disable-line

  const upd = async (u, body, msg) => { const r = await act(() => put(`/admin/usuarios/${u.id}`, body), msg); if (r.ok) load(); };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">Usuarios</h2>
          <p className="mt-1 max-w-2xl text-fg/60">Quién puede entrar al panel y qué puede hacer. Un usuario limitado a una sede solo ve y cambia el menú, precios y pedidos de esa sede.</p>
        </div>
        <button type="button" onClick={() => setNeu(true)} className="btn btn-green"><Icon name="plus" className="h-4 w-4" />Nuevo usuario</button>
      </div>

      <ul className="mt-6 space-y-3">
        {data.datos.map((u) => {
          const mine = u.id === me.id;
          return (
            <li key={u.id} className={`flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-fg/10 bg-card p-4 ${u.activo ? '' : 'opacity-60'}`}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand font-display text-lg font-extrabold text-ink">{u.nombre[0]}</span>
              <div className="min-w-0 flex-1 basis-56">
                <p className="flex flex-wrap items-center gap-2 font-bold">{u.nombre}{mine && <span className="rounded-full bg-fg/15 px-2 py-0.5 text-[11px] uppercase tracking-wider">Tú</span>}{u.bloqueado && <span className="rounded-full bg-red-500 px-2 py-0.5 text-[11px] uppercase tracking-wider text-white">Bloqueado</span>}</p>
                <p className="truncate text-sm text-fg/55">@{u.usuario} · {ROLES[u.rol] || u.rol}{u.sede ? ` · solo ${sedes.find((s) => s.id === u.sede)?.name || u.sede}` : ''}</p>
                <p className="text-xs text-fg/45">Último ingreso: {ago(u.ultimo_login)} · 2FA {u.totp_activo ? 'activo' : 'no'}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Switch on={u.activo} disabled={mine} onChange={(v) => upd(u, { activo: v }, v ? 'Usuario activado' : 'Usuario desactivado')} label={`${u.nombre} activo`} />
                {!mine && <button type="button" className="btn btn-line px-3 py-2 text-[12px]" onClick={() => setConfirm({ u, kind: 'reset' })}>Nueva contraseña</button>}
              </div>
            </li>
          );
        })}
      </ul>

      {neu && <NewUser roles={data.roles} sedes={sedes} onClose={() => setNeu(false)} onCreated={load} />}
      <Confirm open={!!confirm} yes="Sí, continuar" title={confirm?.kind === 'reset' ? 'Generar nueva contraseña' : 'Quitar verificación en dos pasos'}
        text={confirm ? (confirm.kind === 'reset' ? `Se generará una contraseña temporal para ${confirm.u.nombre}.` : `${confirm.u.nombre} podrá entrar solo con su contraseña hasta que vuelva a activar el 2FA.`) : ''}
        onNo={() => setConfirm(null)}
        onYes={async () => {
          const { u, kind } = confirm; setConfirm(null);
          const r = await act(() => post(`/admin/usuarios/${u.id}/${kind === 'reset' ? 'reset-password' : 'quitar-2fa'}`), kind === 'reset' ? null : '2FA desactivado');
          if (r.ok) { load(); if (kind === 'reset') setTmp({ u, pass: r.r.password_temporal }); }
        }} />
      <Modal open={!!tmp} onClose={() => setTmp(null)} title="Contraseña temporal" footer={<button type="button" className="btn btn-green" onClick={() => setTmp(null)}>Listo</button>}>
        {tmp && <div className="space-y-3"><p>Entrégala a {tmp.u.nombre} por un canal seguro. Puede cambiarla desde Seguridad.</p><p className="rounded-xl bg-fg/5 p-4 font-mono text-lg font-bold select-all">{tmp.pass}</p><p className="text-sm font-bold text-amber-500">No se volverá a mostrar.</p></div>}
      </Modal>
    </div>
  );
}
