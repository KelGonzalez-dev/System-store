import { useState } from 'react';
import { SOCIAL_KINDS, socialFrom } from '../data/content';
import { useStore } from '../hooks/useStore';
import { Icon, SocialIcon } from '../components/Icons';
import { Confirm, Field, Modal, Switch, inputCls, useAct } from './ui';

function SocialForm({ social, onClose }) {
  const { saveSocial } = useStore();
  const act = useAct();
  const [kind, setKind] = useState(social ? social.kind : 'instagram');
  const [v, setV] = useState(social ? social.url : '');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const r = socialFrom(kind, v);
    if (!r) return setErr('Escribe el usuario o el enlace');
    const res = await act(() => saveSocial({ id: social ? social.id : null, isNew: !social, kind, raw: v.trim() }), social ? 'Red social actualizada' : 'Red social agregada');
    if (res.ok) onClose();
    else setErr(res.e?.message || 'No se pudo guardar');
  };
  const prev = socialFrom(kind, v);

  return (
    <Modal open onClose={onClose} title={social ? 'Editar red social' : 'Agregar red social'}
      action={<button type="submit" form="sform" className="btn btn-green px-5 py-2.5 text-[12px]">{social ? 'Guardar' : 'Agregar'}</button>}
      footer={<><button type="button" className="btn btn-line" onClick={onClose}>Cancelar</button><button type="submit" form="sform" className="btn btn-green">{social ? 'Guardar' : 'Agregar'}</button></>}>
      <form id="sform" onSubmit={submit} className="space-y-4">
        <Field label="Red">
          <div className="grid grid-cols-3 gap-2">
            {SOCIAL_KINDS.map(([k, l]) => (
              <button key={k} type="button" onClick={() => setKind(k)} aria-pressed={kind === k} className={`flex flex-col items-center gap-1.5 rounded-xl border-2 px-2 py-3 text-xs font-bold transition-[border-color,background-color,transform] duration-200 active:scale-95 ${kind === k ? 'border-brand bg-brand/15' : 'border-fg/10 hover:border-fg/30'}`}>
                <SocialIcon kind={k} className="h-6 w-6" />{l}
              </button>
            ))}
          </div>
        </Field>
        <Field label="Usuario o enlace" hint="Puedes escribir solo el usuario (@jugosbar) o pegar el enlace completo.">
          <input value={v} onChange={(e) => setV(e.target.value)} placeholder="@jugosbar o https://..." className={inputCls} autoFocus />
        </Field>
        {prev && <p className="fade-up rounded-xl bg-fg/5 px-4 py-3 text-sm text-fg/70">Se mostrará como <b className="text-fg">{prev.label}</b> y abrirá <span className="break-all text-acc">{prev.url}</span></p>}
        {err && <p className="shake rounded-xl bg-red-500/15 px-4 py-3 text-sm font-bold text-red-500" role="alert">{err}</p>}
      </form>
    </Modal>
  );
}

export default function SocialsAdmin() {
  const { socials, removeSocial, toggleSocial } = useStore();
  const act = useAct();
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">Redes sociales</h2>
          <p className="mt-1 max-w-2xl text-fg/60">Agrega, edita o elimina las redes de Jugos Bar. Las que estén activas se muestran en el pie de página y en la galería.</p>
        </div>
        <button type="button" onClick={() => setEdit('new')} className="btn btn-green"><Icon name="plus" className="h-4 w-4" />Agregar red social</button>
      </div>

      <ul className="mt-6 space-y-3">
        {socials.map((s, i) => (
          <li key={s.id} className="pop-in flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-fg/10 bg-card p-4" style={{ '--d': `${Math.min(i, 8) * 35}ms` }}>
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand/15 text-acc transition-opacity ${s.on ? '' : 'opacity-40'}`}><SocialIcon kind={s.kind} className="h-6 w-6" /></span>
            <div className={`min-w-0 flex-1 basis-48 transition-opacity ${s.on ? '' : 'opacity-50'}`}>
              <p className="truncate font-bold">{s.label}</p>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="block truncate text-sm text-fg/55 hover:text-acc">{s.url}</a>
            </div>
            <div className="flex items-center gap-2">
              <Switch on={s.on} onChange={() => act(() => toggleSocial(s.id), s.on ? 'Oculta en el sitio' : 'Visible en el sitio')} label={`${s.label} visible`} />
              <button type="button" onClick={() => setEdit(s)} aria-label={`Editar ${s.label}`} className="grid h-10 w-10 place-items-center rounded-full border border-fg/15 transition-colors hover:border-brand hover:text-acc"><Icon name="edit" className="h-4 w-4" /></button>
              <button type="button" onClick={() => setDel(s)} aria-label={`Eliminar ${s.label}`} className="grid h-10 w-10 place-items-center rounded-full border border-fg/15 transition-colors hover:border-red-500 hover:text-red-500"><Icon name="trash" className="h-4 w-4" /></button>
            </div>
          </li>
        ))}
        {socials.length === 0 && <li className="rounded-2xl border border-dashed border-fg/20 py-14 text-center text-fg/50">Aún no hay redes sociales. Agrega la primera.</li>}
      </ul>

      {edit && <SocialForm key={edit === 'new' ? 'new' : edit.id} social={edit === 'new' ? null : edit} onClose={() => setEdit(null)} />}
      <Confirm open={!!del} title="Eliminar red social" text={del ? `Se eliminará ${del.label} del sitio.` : ''} onNo={() => setDel(null)} onYes={async () => { const id = del.id; setDel(null); await act(() => removeSocial(id), 'Red social eliminada'); }} />
    </div>
  );
}
