import { useMemo, useState } from 'react';
import { useStore } from '../hooks/useStore';
import { Icon } from '../components/Icons';
import { Confirm, Field, Modal, Switch, inputCls, useAct } from './ui';

const Stars = ({ n, size = 'h-4 w-4', onPick }) => (
  <span className="inline-flex gap-0.5" role={onPick ? 'group' : 'img'} aria-label={`${n} de 5 estrellas`}>
    {[1, 2, 3, 4, 5].map((i) => {
      const star = (
        <svg viewBox="0 0 24 24" className={`${size} ${i <= n ? 'text-acc' : 'text-fg/20'}`} fill="currentColor" aria-hidden="true">
          <path d="m12 2.8 2.8 5.9 6.4.9-4.7 4.4 1.2 6.4L12 17.3 6.3 20.4l1.2-6.4L2.8 9.6l6.4-.9L12 2.8Z" />
        </svg>
      );
      return onPick ? <button key={i} type="button" onClick={() => onPick(i)} aria-label={`${i} estrellas`} aria-pressed={n === i} className="transition-transform hover:scale-125 active:scale-90">{star}</button> : <span key={i}>{star}</span>;
    })}
  </span>
);

const when = (t) => {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return 'Justo ahora';
  if (m < 60) return `Hace ${m} min`;
  const h = Math.round(m / 60);
  if (h < 24) return `Hace ${h} h`;
  return `Hace ${Math.round(h / 24)} días`;
};

function ReviewForm({ review, onClose }) {
  const { saveReview, sedes } = useStore();
  const act = useAct();
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState(() => review || { isNew: true, n: '', sede: sedes[0]?.name, stars: 5, t: '', status: 'publicada', reply: '', src: 'admin', d: Date.now() });
  const [err, setErr] = useState('');
  const set = (p) => setF((v) => ({ ...v, ...p }));

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (!f.n.trim()) return setErr('Escribe el nombre del cliente');
    if (!f.t.trim()) return setErr('Escribe el comentario');
    setBusy(true);
    const res = await act(() => saveReview({ ...f, n: f.n.trim(), t: f.t.trim(), reply: (f.reply || '').trim() }), review ? 'Reseña actualizada' : 'Reseña agregada');
    setBusy(false);
    if (res.ok) onClose();
    else setErr(res.e?.message || 'No se pudo guardar');
  };

  return (
    <Modal open onClose={onClose} wide title={review ? 'Editar reseña' : 'Nueva reseña'}
      action={<button type="submit" form="rform" className="btn btn-green px-5 py-2.5 text-[12px]">{review ? 'Guardar' : 'Agregar'}</button>}
      footer={<><button type="button" className="btn btn-line" onClick={onClose}>Cancelar</button><button type="submit" form="rform" className="btn btn-green">{review ? 'Guardar cambios' : 'Agregar reseña'}</button></>}>
      <form id="rform" onSubmit={submit} className="grid gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <Field label="Nombre del cliente"><input value={f.n} onChange={(e) => set({ n: e.target.value })} placeholder="Ej: Laura M." className={inputCls} autoFocus /></Field>
          <Field label="Sede">
            <select value={f.sede} onChange={(e) => set({ sede: e.target.value })} className={inputCls}>
              {sedes.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
          </Field>
          <Field label="Calificación"><div className="rounded-xl border-2 border-fg/10 bg-fg/5 px-4 py-3"><Stars n={f.stars} size="h-7 w-7" onPick={(n) => set({ stars: n })} /></div></Field>
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-fg/10 p-4">
            <div><p className="font-bold">Visible en el sitio</p><p className="text-xs text-fg/50">{f.status === 'publicada' ? 'Se muestra en Reseñas' : 'Está oculta'}</p></div>
            <Switch on={f.status === 'publicada'} onChange={(v) => set({ status: v ? 'publicada' : 'oculta' })} label="Visible en el sitio" />
          </div>
        </div>
        <div className="space-y-4">
          <Field label="Comentario"><textarea value={f.t} onChange={(e) => set({ t: e.target.value })} rows={4} placeholder="Lo que dijo el cliente" className={`${inputCls} resize-none`} /></Field>
          <Field label="Respuesta de Jugos Bar" hint="Opcional. Se muestra debajo de la reseña en el sitio."><textarea value={f.reply} onChange={(e) => set({ reply: e.target.value })} rows={3} placeholder="Gracias por tu comentario..." className={`${inputCls} resize-none`} /></Field>
        </div>
        {err && <p className="shake rounded-xl bg-red-500/15 px-4 py-3 text-sm font-bold text-red-500 md:col-span-2" role="alert">{err}</p>}
      </form>
    </Modal>
  );
}

export default function Reviews() {
  const { reviews, setReviewStatus, removeReview, saveReview } = useStore();
  const act = useAct();
  const [filter, setFilter] = useState('todas');
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);
  const [reply, setReply] = useState(null);
  const [draft, setDraft] = useState('');

  const pub = reviews.filter((r) => r.status === 'publicada');
  const avg = pub.length ? (pub.reduce((a, r) => a + r.stars, 0) / pub.length).toFixed(1).replace('.', ',') : '0';
  const pend = reviews.filter((r) => r.status === 'pendiente');
  const list = useMemo(() => reviews.filter((r) => filter === 'todas' || (filter === 'visibles' ? r.status === 'publicada' : filter === 'pendientes' ? r.status === 'pendiente' : r.status === 'oculta')), [reviews, filter]);
  const filters = [['todas', 'Todas', reviews.length], ['visibles', 'Visibles', pub.length], ...(pend.length ? [['pendientes', 'Por aprobar', pend.length]] : []), ['ocultas', 'Ocultas', reviews.length - pub.length - pend.length]];

  const openReply = (r) => { setReply(r.id); setDraft(r.reply || ''); };
  const sendReply = async (r) => {
    const res = await act(() => saveReview({ ...r, reply: draft.trim() }), draft.trim() ? 'Respuesta publicada' : 'Respuesta eliminada');
    if (res.ok) setReply(null);
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">Reseñas</h2>
          <p className="mt-1 text-fg/60">Las reseñas de los clientes aparecen aquí. Desde aquí puedes responderlas, ocultarlas, editarlas o eliminarlas.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 rounded-2xl border border-fg/10 bg-card px-4 py-2.5"><span className="font-display text-4xl font-extrabold text-acc">{avg}</span><span><Stars n={Math.round(Number(avg.replace(',', '.')))} /><span className="block text-xs font-bold text-fg/50">{pub.length} visibles</span></span></div>
          <button type="button" onClick={() => setEdit('new')} className="btn btn-green"><Icon name="plus" className="h-4 w-4" />Nueva reseña</button>
        </div>
      </div>

      <div className="no-scrollbar -mx-1 mt-6 flex gap-2 overflow-x-auto px-1" role="group" aria-label="Filtrar reseñas">
        {filters.map(([id, l, c]) => (
          <button key={id} type="button" onClick={() => setFilter(id)} aria-pressed={filter === id} className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition-[background-color,color,transform] duration-300 active:scale-95 ${filter === id ? 'bg-brand text-ink' : 'bg-fg/5 text-fg/70 hover:bg-fg/10'}`}>{l} <span className="opacity-60">{c}</span></button>
        ))}
      </div>

      <ul className="mt-5 space-y-3">
        {list.map((r, n) => (
          <li key={r.id} className={`pop-in rounded-2xl border bg-card p-4 transition-opacity sm:p-5 ${r.status === 'oculta' ? 'border-fg/10 opacity-60' : 'border-fg/10'}`} style={{ '--d': `${Math.min(n, 8) * 35}ms` }}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand font-display text-lg font-extrabold text-ink">{r.n[0]}</span>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 font-bold">{r.n}
                    {r.src === 'cliente' && <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink">Nueva</span>}
                    {r.status === 'oculta' && <span className="rounded-full bg-fg/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">Oculta</span>}
                    {r.status === 'pendiente' && <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink">Por aprobar</span>}
                  </p>
                  <p className="truncate text-sm text-fg/55">{r.sede} · {when(r.d)}</p>
                </div>
              </div>
              <Stars n={r.stars} size="h-5 w-5" />
            </div>
            <p className="mt-3 text-fg/85">{r.t}</p>

            {r.reply && reply !== r.id && (
              <div className="mt-3 rounded-xl bg-brand/10 p-3 text-sm"><p className="mb-0.5 text-xs font-bold uppercase tracking-[.14em] text-acc">Tu respuesta</p><p className="text-fg/80">{r.reply}</p></div>
            )}
            {reply === r.id && (
              <div className="fade-up mt-3 space-y-2">
                <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={3} autoFocus placeholder="Escribe una respuesta pública para este cliente" className={`${inputCls} resize-none`} />
                <div className="flex gap-2"><button type="button" onClick={() => sendReply(r)} className="btn btn-green px-5 py-2.5 text-[12px]">Publicar respuesta</button><button type="button" onClick={() => setReply(null)} className="btn btn-line px-5 py-2.5 text-[12px]">Cancelar</button></div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-fg/10 pt-4">
              <button type="button" onClick={() => openReply(r)} className="inline-flex items-center gap-2 rounded-full border border-fg/15 px-4 py-2 text-sm font-bold transition-colors hover:border-brand hover:text-acc"><Icon name="edit" className="h-4 w-4" />{r.reply ? 'Editar respuesta' : 'Responder'}</button>
              <button type="button" onClick={() => act(() => setReviewStatus(r.id, r.status === 'publicada' ? 'oculta' : 'publicada'), r.status === 'publicada' ? 'Reseña oculta del sitio' : 'Reseña visible en el sitio')} className="inline-flex items-center gap-2 rounded-full border border-fg/15 px-4 py-2 text-sm font-bold transition-colors hover:border-brand hover:text-acc"><Icon name="eye" className="h-4 w-4" />{r.status === 'publicada' ? 'Ocultar' : r.status === 'pendiente' ? 'Aprobar' : 'Mostrar'}</button>
              <button type="button" onClick={() => setEdit(r)} className="inline-flex items-center gap-2 rounded-full border border-fg/15 px-4 py-2 text-sm font-bold transition-colors hover:border-brand hover:text-acc">Editar</button>
              <button type="button" onClick={() => setDel(r)} aria-label={`Eliminar reseña de ${r.n}`} className="ml-auto grid h-10 w-10 place-items-center rounded-full border border-fg/15 transition-colors hover:border-red-500 hover:text-red-500"><Icon name="trash" className="h-4 w-4" /></button>
            </div>
          </li>
        ))}
        {list.length === 0 && <li className="rounded-2xl border border-dashed border-fg/20 py-14 text-center text-fg/50">No hay reseñas en esta vista</li>}
      </ul>

      {edit && <ReviewForm key={edit === 'new' ? 'new' : edit.id} review={edit === 'new' ? null : edit} onClose={() => setEdit(null)} />}
      <Confirm open={!!del} title="Eliminar reseña" text={del ? `Se eliminará la reseña de ${del.n}. Esta acción no se puede deshacer.` : ''} onNo={() => setDel(null)} onYes={async () => { const id = del.id; setDel(null); await act(() => removeReview(id), 'Reseña eliminada'); }} />
    </div>
  );
}
