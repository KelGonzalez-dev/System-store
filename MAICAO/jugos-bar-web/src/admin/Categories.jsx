import { useState } from 'react';
import { useStore } from '../hooks/useStore';
import { Icon, ItemIcon } from '../components/Icons';
import { Confirm, inputCls, useAct } from './ui';

const ICONS = [['cup', 'Jugo'], ['shake', 'Batido'], ['sandwich', 'Sándwich'], ['plate', 'Plato'], ['bowl', 'Frutas']];

function IconPick({ value, onChange }) {
  return (
    <div className="flex gap-1.5" role="radiogroup" aria-label="Ícono">
      {ICONS.map(([k, l]) => (
        <button key={k} type="button" role="radio" aria-checked={value === k} aria-label={l} onClick={() => onChange(k)} className={`grid h-11 w-11 place-items-center rounded-xl border-2 p-1.5 transition-[border-color,transform,background-color] duration-200 active:scale-90 ${value === k ? 'border-brand bg-brand/15' : 'border-fg/10 hover:border-fg/30'}`}>
          <ItemIcon type={k} color="#85c223" />
        </button>
      ))}
    </div>
  );
}

function CatName({ c, onCommit }) {
  const [v, setV] = useState(c.name);
  const [seen, setSeen] = useState(c.name);
  if (seen !== c.name) { setSeen(c.name); setV(c.name); }
  const commit = () => { const n = v.trim(); if (!n) return setV(c.name); if (n !== c.name) onCommit(n); };
  return <input value={v} onChange={(e) => setV(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} aria-label="Nombre de la categoría" maxLength={60} className={`${inputCls} min-w-[10rem] flex-1 basis-48 font-bold`} />;
}

export default function Categories() {
  const { cats, items, addCat, updateCat, moveCat, removeCat } = useStore();
  const act = useAct();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('cup');
  const [del, setDel] = useState(null);

  const add = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const res = await act(() => addCat(name.trim(), icon), 'Categoría creada');
    if (res.ok) setName('');
  };
  const count = (id) => items.filter((i) => i.cat === id).length;

  return (
    <div>
      <h2 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">Categorías</h2>
      <p className="mt-1 text-fg/60">Crea, renombra y ordena las categorías del menú. El orden se refleja en el sitio público.</p>

      <form onSubmit={add} className="mt-6 flex flex-wrap items-end gap-3 rounded-2xl border border-fg/10 bg-card p-4">
        <label className="min-w-[12rem] flex-1">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-[.16em] text-fg/55">Nueva categoría</span>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej: Desayunos" className={inputCls} />
        </label>
        <IconPick value={icon} onChange={setIcon} />
        <button type="submit" className="btn btn-green" disabled={!name.trim()}><Icon name="plus" className="h-4 w-4" />Crear</button>
      </form>

      <ul className="mt-5 space-y-3">
        {cats.map((c, i) => (
          <li key={c.id} className="pop-in flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-fg/10 bg-card p-3 sm:p-4" style={{ '--d': `${Math.min(i, 8) * 35}ms` }}>
            <div className="flex flex-col">
              <button type="button" onClick={() => act(() => moveCat(c.id, -1))} disabled={i === 0} aria-label={`Subir ${c.name}`} className="grid h-7 w-9 place-items-center rounded-lg text-fg/60 transition-colors hover:bg-fg/10 hover:text-fg disabled:opacity-25"><Icon name="up" className="h-4 w-4" /></button>
              <button type="button" onClick={() => act(() => moveCat(c.id, 1))} disabled={i === cats.length - 1} aria-label={`Bajar ${c.name}`} className="grid h-7 w-9 place-items-center rounded-lg text-fg/60 transition-colors hover:bg-fg/10 hover:text-fg disabled:opacity-25"><Icon name="down" className="h-4 w-4" /></button>
            </div>
            <CatName c={c} onCommit={(n) => act(() => updateCat(c.id, { name: n }), 'Categoría actualizada')} />
            <IconPick value={c.icon} onChange={(v) => act(() => updateCat(c.id, { icon: v }), 'Ícono actualizado')} />
            <span className="rounded-full bg-fg/5 px-3 py-1.5 text-sm font-bold text-fg/60">{c.productos ?? count(c.id)} productos</span>
            <button type="button" onClick={() => setDel(c)} disabled={count(c.id) > 0} title={count(c.id) > 0 ? 'Mueve o elimina sus productos primero' : 'Eliminar'} aria-label={`Eliminar ${c.name}`} className="grid h-10 w-10 place-items-center rounded-full border border-fg/15 transition-colors hover:border-red-500 hover:text-red-500 disabled:opacity-25 disabled:hover:border-fg/15 disabled:hover:text-fg"><Icon name="trash" className="h-4 w-4" /></button>
          </li>
        ))}
      </ul>
      <Confirm open={!!del} title="Eliminar categoría" text={del ? `Se eliminará la categoría "${del.name}".` : ''} onNo={() => setDel(null)} onYes={async () => { const id = del.id; setDel(null); await act(() => removeCat(id), 'Categoría eliminada'); }} />
    </div>
  );
}
