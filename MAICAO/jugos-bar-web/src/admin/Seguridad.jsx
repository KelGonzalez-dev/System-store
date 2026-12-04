import { useEffect, useState } from 'react';
import { get, post } from '../api';
import { useStore } from '../hooks/useStore';
import { Field, inputCls, useAct } from './ui';
import { Icon } from '../components/Icons';

export function PasswordForm({ forced = false, onDone }) {
  const act = useAct();
  const [a, setA] = useState('');
  const [n, setN] = useState('');
  const [n2, setN2] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (n !== n2) return setErr('Las contraseñas nuevas no coinciden');
    setErr('');
    setBusy(true);
    const res = await act(() => post('/auth/password', { actual: a, nueva: n }), 'Contraseña actualizada');
    setBusy(false);
    if (res.ok) { setA(''); setN(''); setN2(''); onDone?.(); } else setErr(res.e?.message || 'No se pudo cambiar');
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label={forced ? 'Contraseña temporal' : 'Contraseña actual'}><input type="password" value={a} onChange={(e) => setA(e.target.value)} autoComplete="current-password" className={inputCls} /></Field>
      <Field label="Contraseña nueva" hint="Mínimo 8 caracteres."><input type="password" value={n} onChange={(e) => setN(e.target.value)} autoComplete="new-password" className={inputCls} /></Field>
      <Field label="Repite la contraseña nueva"><input type="password" value={n2} onChange={(e) => setN2(e.target.value)} autoComplete="new-password" className={inputCls} /></Field>
      {err && <p className="shake rounded-xl bg-red-500/15 px-4 py-3 text-sm font-bold text-red-500" role="alert">{err}</p>}
      <button type="submit" className="btn btn-green" disabled={busy || !a || !n || !n2}><Icon name="lock" className="h-4 w-4" />{busy ? 'Guardando…' : 'Cambiar contraseña'}</button>
    </form>
  );
}

export default function Seguridad() {
  return (
    <div>
      <h2 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">Seguridad</h2>
      <p className="mt-1 max-w-2xl text-fg/60">Cambia tu contraseña de acceso al panel.</p>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-fg/10 bg-card p-5">
          <h3 className="mb-4 font-display text-2xl font-extrabold uppercase">Contraseña</h3>
          <PasswordForm />
        </section>
      </div>
    </div>
  );
}
