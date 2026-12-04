import { useState } from 'react';
import { fmtPhone, mapsLink, waLink } from '../data/content';
import { useStore } from '../hooks/useStore';
import { Icon, WhatsAppIcon } from '../components/Icons';
import { Field, inputCls, useAct } from './ui';

const digits = (v) => String(v || '').replace(/\D/g, '');
const local = (wa) => { const d = digits(wa); return d.startsWith('57') && d.length === 12 ? d.slice(2) : d; };

function SedeCard({ s, i }) {
  const { updateSede } = useStore();
  const act = useAct();
  const [f, setF] = useState({ name: s.name, address: s.address, wa: local(s.wa), tel: s.tel || '' });
  const [err, setErr] = useState('');
  const dirty = f.name !== s.name || f.address !== s.address || f.wa !== local(s.wa) || f.tel !== (s.tel || '');
  const set = (p) => setF((v) => ({ ...v, ...p }));

  const save = async (e) => {
    e.preventDefault();
    const wa = digits(f.wa);
    if (!f.name.trim()) return setErr('Escribe el nombre de la sede');
    if (!f.address.trim()) return setErr('Escribe la dirección');
    if (wa.length !== 10 || wa[0] !== '3') return setErr('El WhatsApp debe tener 10 dígitos y empezar por 3 (ejemplo: 301 760 3201)');
    setErr('');
    const res = await act(() => updateSede(s.id, { name: f.name.trim(), address: f.address.trim(), wa: `57${wa}`, tel: f.tel.trim() }), `Datos guardados: ${f.name.trim()}`);
    if (!res.ok) setErr(res.e?.message || 'No se pudo guardar');
  };

  return (
    <form onSubmit={save} className="pop-in rounded-3xl border border-fg/10 bg-card p-5 sm:p-6" style={{ '--d': `${i * 70}ms` }}>
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand font-display text-xl font-extrabold text-ink">{s.n}</span>
        <div className="min-w-0">
          <h3 className="truncate font-display text-2xl font-extrabold uppercase leading-none">{s.name}</h3>
          <p className="mt-1 text-sm text-fg/55">WhatsApp actual: {fmtPhone(s.wa)}</p>
        </div>
        {dirty && <span className="fade-up ml-auto rounded-full bg-brand/20 px-3 py-1 text-xs font-bold text-acc">Cambios sin guardar</span>}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Nombre de la sede"><input value={f.name} onChange={(e) => set({ name: e.target.value })} className={inputCls} /></Field>
        <Field label="Dirección"><input value={f.address} onChange={(e) => set({ address: e.target.value })} className={inputCls} /></Field>
        <Field label="WhatsApp para pedidos" hint="Aquí llegan los pedidos del carrito de esta sede.">
          <div className="flex items-center rounded-xl border-2 border-fg/10 bg-fg/5 focus-within:border-brand">
            <span className="flex items-center gap-1.5 border-r border-fg/10 px-3 text-sm font-bold text-fg/60"><WhatsAppIcon className="h-4 w-4 text-acc" />+57</span>
            <input value={f.wa} onChange={(e) => set({ wa: digits(e.target.value).slice(0, 10) })} inputMode="numeric" placeholder="301 760 3201" aria-label="WhatsApp" className="w-full bg-transparent px-3 py-3 text-[16px] font-bold tabular-nums focus:outline-none" />
          </div>
        </Field>
        <Field label="Teléfono para llamadas (opcional)" hint="Se muestra en el carrito y en la tarjeta de la sede.">
          <div className="flex items-center rounded-xl border-2 border-fg/10 bg-fg/5 focus-within:border-brand">
            <span className="flex items-center gap-1.5 border-r border-fg/10 px-3 text-sm font-bold text-fg/60"><Icon name="phone" className="h-4 w-4 text-acc" /></span>
            <input value={f.tel} onChange={(e) => set({ tel: e.target.value })} placeholder="Ej: 605 123 4567" aria-label="Teléfono" className="w-full bg-transparent px-3 py-3 text-[16px] tabular-nums focus:outline-none" />
          </div>
        </Field>
      </div>

      {err && <p className="shake mt-4 rounded-xl bg-red-500/15 px-4 py-3 text-sm font-bold text-red-500" role="alert">{err}</p>}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-green" disabled={!dirty}><Icon name="check" className="h-4 w-4" />Guardar cambios</button>
        {dirty && <button type="button" onClick={() => { setF({ name: s.name, address: s.address, wa: local(s.wa), tel: s.tel || '' }); setErr(''); }} className="btn btn-line">Descartar</button>}
        <a href={waLink(s, `Hola ${s.name}, esto es una prueba desde el panel.`)} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-2 text-sm font-bold text-fg/60 transition-colors hover:text-acc"><WhatsAppIcon className="h-4 w-4" />Probar WhatsApp</a>
        <a href={mapsLink(s)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-fg/60 transition-colors hover:text-acc"><Icon name="pin" className="h-4 w-4" />Ver en mapa</a>
      </div>
    </form>
  );
}

export default function SedesAdmin() {
  const { sedes } = useStore();
  return (
    <div>
      <h2 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">Sedes y contactos</h2>
      <p className="mt-1 max-w-2xl text-fg/60">Actualiza el WhatsApp, el teléfono y la dirección de cada sede. Se cambian al instante en el carrito, el menú, las tarjetas de sedes y el pie de página.</p>
      <div className="mt-6 space-y-4">
        {sedes.map((s, i) => <SedeCard key={s.id} s={s} i={i} />)}
      </div>
    </div>
  );
}
