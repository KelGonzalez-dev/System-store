import { useMemo, useState } from 'react';
import { cop, sized } from '../data/content';
import { useStore } from '../hooks/useStore';
import { go } from '../router';
import { Icon, ItemIcon } from '../components/Icons';
import { Confirm, Field, Modal, Switch, inputCls, useAct } from './ui';
import ProductForm from './ProductForm';

function PriceInput({ value, disabled, onCommit, label }) {
  const [v, setV] = useState(String(value));
  const [seen, setSeen] = useState(value);
  if (seen !== value) { setSeen(value); setV(String(value)); }
  const commit = () => {
    const n = Math.max(0, Math.round(Number(v) || 0));
    setV(String(n));
    if (n !== value) onCommit(n);
  };
  return (
    <label className={`flex items-center gap-1 rounded-xl bg-fg/5 px-3 transition-opacity ${disabled ? 'opacity-40' : ''}`}>
      <span className="text-fg/50">$</span>
      <input type="number" min="0" step="500" inputMode="numeric" value={v} disabled={disabled} aria-label={label} onChange={(e) => setV(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} className="w-20 bg-transparent py-2 text-right font-bold tabular-nums focus:outline-none" />
    </label>
  );
}

function SedePicker({ onPick }) {
  const { sedes, items } = useStore();
  return (
    <div>
      <h2 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">Menú por sede</h2>
      <p className="mt-1 max-w-xl text-fg/60">Cada sede tiene su propio menú y sus propios precios. Elige cuál vas a modificar para no mezclarlos.</p>
      <p className="mt-6 text-xs font-bold uppercase tracking-[.2em] text-fg/50">Paso 1 · ¿De qué sede es el menú?</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-4">
        {sedes.map((s, i) => {
          const on = items.filter((x) => x.avail[s.id] && x.avail[s.id].on).length;
          return (
            <button key={s.id} type="button" onClick={() => onPick(s.id)} className="pop-in group flex items-center gap-4 rounded-2xl border-2 border-fg/10 bg-card p-5 text-left transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_18px_40px_-24px_rgba(61,130,0,.6)]" style={{ '--d': `${i * 70}ms` }}>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand font-display text-2xl font-extrabold text-ink">{s.n}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-display text-2xl font-extrabold uppercase leading-none">{s.name}</span>
                <span className="mt-1 block truncate text-sm text-fg/55">{s.address}</span>
                <span className="mt-2 inline-block rounded-full bg-fg/5 px-3 py-1 text-xs font-bold text-fg/70">{on} de {items.length} productos activos</span>
              </span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-fg/5 transition-colors group-hover:bg-brand group-hover:text-ink"><Icon name="arrow" className="h-4 w-4" /></span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Products({ sede, setSede }) {
  const { items, cats, sedes, sedeOf, setAvail, removeItem, copyMenu, me } = useStore();
  const canMenu = me?.permisos?.includes('menu.gestionar');
  const canPrice = me?.permisos?.includes('precios.gestionar');
  const global = canMenu && !me?.sede; // crear/editar/eliminar productos es global
  const act = useAct();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('todas');
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);
  const [copy, setCopy] = useState(false);
  const [from, setFrom] = useState('');
  const [sure, setSure] = useState(false);
  const s = sede ? sedeOf(sede) : null;

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items.filter((i) => (cat === 'todas' || i.cat === cat) && (!t || `${i.name} ${i.desc}`.toLowerCase().includes(t)));
  }, [items, q, cat]);

  if (!s) return <SedePicker onPick={setSede} />;

  const iconOf = (c) => cats.find((x) => x.id === c)?.icon || 'cup';
  const nameOf = (c) => cats.find((x) => x.id === c)?.name || 'Sin categoría';
  const onCount = items.filter((i) => i.avail[sede] && i.avail[sede].on).length;
  const others = sedes.filter((x) => x.id !== sede);

  return (
    <div>
      <section className="pop-in overflow-hidden rounded-3xl border-2 border-brand/60 bg-brand/10">
        <div className="flex flex-wrap items-center gap-4 p-5">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand font-display text-2xl font-extrabold text-ink">{s.n}</span>
          <div className="min-w-0 flex-1 basis-72">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-acc">Estás editando el menú de</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold uppercase leading-none sm:text-4xl lg:text-5xl">{s.name}</h2>
            <p className="mt-1 truncate text-sm text-fg/60">{s.address} · {onCount} de {items.length} productos activos</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {sedes.length > 1 && <button type="button" onClick={() => setSede(null)} className="btn btn-line px-4 py-2.5 text-[12px]"><Icon name="swap" className="h-4 w-4" />Cambiar sede</button>}
            {canMenu && others.length > 0 && <button type="button" onClick={() => { setFrom(others[0].id); setCopy(true); }} className="btn btn-line px-4 py-2.5 text-[12px]"><Icon name="copy" className="h-4 w-4" />Copiar de otra sede</button>}
            <button type="button" onClick={() => go(`#/menu/${sede}`)} className="btn btn-line px-4 py-2.5 text-[12px]"><Icon name="eye" className="h-4 w-4" />Ver menú público</button>
          </div>
        </div>
      </section>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-fg/60">Los cambios de precio y disponibilidad solo afectan a <b className="text-fg">{s.name}</b>.</p>
        {global && <button type="button" onClick={() => setEdit('new')} className="btn btn-green"><Icon name="plus" className="h-4 w-4" />Nuevo producto</button>}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_14rem]">
        <label className="flex items-center gap-2 rounded-xl border-2 border-fg/10 bg-fg/5 px-4 focus-within:border-brand">
          <Icon name="search" className="h-4 w-4 text-fg/50" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar producto" aria-label="Buscar producto" className="w-full bg-transparent py-3 text-[16px] placeholder:text-fg/35 focus:outline-none" />
        </label>
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Filtrar por categoría" className={inputCls}>
          <option value="todas">Todas las categorías</option>
          {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <ul className="mt-5 space-y-3">
        {list.map((it, n) => {
          const a = it.avail[sede] || { on: false, price: 0 };
          return (
            <li key={it.id} className="pop-in flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-fg/10 bg-card p-3 sm:p-4" style={{ '--d': `${Math.min(n, 8) * 35}ms` }}>
              <div className={`grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl transition-opacity ${a.on ? '' : 'opacity-40'}`} style={{ background: `${it.c}22` }}>
                {it.img ? <img src={sized(it.img, 200)} alt="" className="h-full w-full object-cover" loading="lazy" /> : <div className="h-10 w-10"><ItemIcon type={iconOf(it.cat)} color={it.c} /></div>}
              </div>
              <div className={`min-w-0 flex-1 basis-40 transition-opacity ${a.on ? '' : 'opacity-50'}`}>
                <p className="flex items-center gap-2 truncate font-bold">{it.name}{it.featured && <Icon name="star" className="h-4 w-4 shrink-0 text-acc" />}</p>
                <p className="truncate text-sm text-fg/55">{nameOf(it.cat)}</p>
              </div>
              <PriceInput value={a.price} disabled={!a.on || !canPrice} label={`Precio de ${it.name} en ${s.name}`} onCommit={(p) => act(() => setAvail(it.id, sede, { price: p }), `Precio en ${s.name}: ${cop(p)}`)} />
              <div className="flex items-center gap-2">
                <Switch on={a.on} disabled={!canMenu} onChange={(v) => act(() => setAvail(it.id, sede, { on: v }), v ? `Activado en ${s.name}` : `Desactivado en ${s.name}`)} label={`${it.name} en ${s.name}`} />
                {global && <button type="button" onClick={() => setEdit(it)} aria-label={`Editar ${it.name}`} className="grid h-10 w-10 place-items-center rounded-full border border-fg/15 transition-colors hover:border-brand hover:text-acc"><Icon name="edit" className="h-4 w-4" /></button>}
                {global && <button type="button" onClick={() => setDel(it)} aria-label={`Eliminar ${it.name}`} className="grid h-10 w-10 place-items-center rounded-full border border-fg/15 transition-colors hover:border-red-500 hover:text-red-500"><Icon name="trash" className="h-4 w-4" /></button>}
              </div>
            </li>
          );
        })}
        {list.length === 0 && <li className="rounded-2xl border border-dashed border-fg/20 py-14 text-center text-fg/50">No hay productos con ese filtro</li>}
      </ul>

      {edit && <ProductForm key={edit === 'new' ? 'new' : edit.id} item={edit === 'new' ? null : edit} defaultSede={sede} onClose={() => setEdit(null)} />}
      <Confirm open={!!del} title="Eliminar producto" text={del ? `Se eliminará "${del.name}" de todas las sedes (no solo de ${s.name}). Si solo quieres quitarlo de esta sede, usa el interruptor.` : ''} onNo={() => setDel(null)} onYes={async () => { const id = del.id; setDel(null); await act(() => removeItem(id), 'Producto eliminado'); }} />

      <Modal open={copy} onClose={() => setCopy(false)} title="Copiar menú de otra sede" footer={<><button type="button" className="btn btn-line" onClick={() => setCopy(false)}>Cancelar</button><button type="button" className="btn btn-green" onClick={() => { setCopy(false); setSure(true); }}>Continuar</button></>}>
        <p className="mb-4 text-fg/70">Copia la disponibilidad y los precios de otra sede hacia <b className="text-fg">{s.name}</b>. Es útil para empezar un menú nuevo a partir de uno existente.</p>
        <Field label="Copiar desde">
          <select value={from} onChange={(e) => setFrom(e.target.value)} className={inputCls}>
            {others.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </Field>
      </Modal>
      <Confirm open={sure} title="¿Reemplazar este menú?" yes="Sí, copiar" text={`Se reemplazarán la disponibilidad y los precios de ${s.name} con los de ${from ? sedeOf(from)?.name : ''}. Esta acción no se puede deshacer.`} onNo={() => setSure(false)} onYes={async () => { setSure(false); await act(() => copyMenu(from, sede), 'Menú copiado'); }} />
    </div>
  );
}
