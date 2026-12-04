import { useRef, useState } from 'react';
import { sized } from '../data/content';
import { useStore } from '../hooks/useStore';
import { Icon } from '../components/Icons';
import { Confirm, inputCls, useAct } from './ui';

function AltInput({ p, onCommit }) {
  const [v, setV] = useState(p.alt);
  const [seen, setSeen] = useState(p.alt);
  if (seen !== p.alt) { setSeen(p.alt); setV(p.alt); }
  return <input value={v} onChange={(e) => setV(e.target.value)} onBlur={() => v.trim() !== p.alt && onCommit(v.trim())} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} maxLength={160} aria-label="Descripción de la foto" className={`${inputCls} !py-2 !text-[14px]`} />;
}

export default function GalleryAdmin() {
  const { gallery, addPhotos, removePhoto, setPhotoAlt } = useStore();
  const act = useAct();
  const input = useRef(null);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [del, setDel] = useState(null);

  const upload = async (files) => {
    const imgs = [...files].filter((f) => f.type.startsWith('image/'));
    if (!imgs.length) return;
    setBusy(true);
    // Se suben las fotos ORIGINALES, una por una, sin reducirlas: el servidor conserva la máxima calidad
    // y crea versiones livianas para que el sitio cargue rápido en cualquier celular.
    await act(async () => {
      let n = 0;
      for (const f of imgs.slice(0, 20)) {
        if (f.size > 30 * 1024 * 1024) throw new Error(`"${f.name}" pesa más de 30 MB`);
        n += await addPhotos([f]);
      }
      return n;
    }, (n) => `${n} ${n === 1 ? 'foto agregada' : 'fotos agregadas'}`);
    setBusy(false);
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">Galería</h2>
          <p className="mt-1 text-fg/60">{gallery.length} fotos. Se muestran en la sección Galería del sitio.</p>
        </div>
        <button type="button" onClick={() => input.current && input.current.click()} className="btn btn-green" disabled={busy}><Icon name="upload" className="h-4 w-4" />{busy ? 'Subiendo' : 'Subir fotos'}</button>
      </div>
      <input ref={input} type="file" accept="image/*" multiple className="hidden" onChange={(e) => { upload(e.target.files); e.target.value = ''; }} />

      <div
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); upload(e.dataTransfer.files); }}
        onClick={() => input.current && input.current.click()}
        role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && input.current && input.current.click()}
        className={`mt-6 grid cursor-pointer place-items-center rounded-3xl border-2 border-dashed px-4 py-10 text-center transition-[border-color,background-color,transform] duration-300 ${over ? 'scale-[1.01] border-brand bg-brand/10' : 'border-fg/20 hover:border-brand/60'}`}>
        <Icon name="image" className="h-9 w-9 text-acc" />
        <p className="mt-3 font-bold">Arrastra tus fotos aquí o toca para elegirlas</p>
        <p className="text-sm text-fg/50">Hasta 20 a la vez, de hasta 30 MB cada una. Se conserva la máxima calidad y el sitio carga versiones livianas según el dispositivo.</p>
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
        {gallery.map((p, n) => (
          <li key={p.id} className="pop-in overflow-hidden rounded-2xl border border-fg/10 bg-card" style={{ '--d': `${Math.min(n, 8) * 35}ms` }}>
            <div className="group relative aspect-[4/3] overflow-hidden bg-fg/5">
              <img src={p.thumb || sized(p.src, 500)} alt={p.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <button type="button" onClick={() => setDel(p)} aria-label={`Eliminar foto ${p.alt}`} className="absolute right-2 top-2 grid h-10 w-10 place-items-center rounded-full bg-ink/70 text-white backdrop-blur transition-colors hover:bg-red-600"><Icon name="trash" className="h-4 w-4" /></button>
            </div>
            <div className="p-3">
              <AltInput p={p} onCommit={(alt) => act(() => setPhotoAlt(p.id, alt), 'Descripción guardada')} />
            </div>
          </li>
        ))}
      </ul>
      {gallery.length === 0 && <p className="mt-6 rounded-2xl border border-dashed border-fg/20 py-14 text-center text-fg/50">La galería está vacía</p>}
      <Confirm open={!!del} title="Eliminar foto" text="La foto dejará de verse en la galería del sitio." onNo={() => setDel(null)} onYes={async () => { const id = del.id; setDel(null); await act(() => removePhoto(id), 'Foto eliminada'); }} />
    </div>
  );
}
