import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useI18n } from '../i18n';
import { sized } from '../data/content';

const MAX = 5;

/** Imagen con zoom: pellizco (celular), rueda (computador), doble toque/clic, arrastrar para mover y botones +/−.
 *  `zoomedRef.current` es true mientras la foto está ampliada (para no confundir el arrastre con "pasar de foto"). */
export function ZoomImg({ zoomedRef, className = '', ...imgProps }) {
  const { t } = useI18n();
  const box = useRef(null);
  const img = useRef(null);
  const S = useRef({ s: 1, x: 0, y: 0, p: new Map(), d0: 0, s0: 1, moved: false, lastTap: 0 });
  const [pct, setPct] = useState(100);

  const paint = useCallback(() => {
    const st = S.current; const b = box.current; if (!b || !img.current) return;
    const mx = ((st.s - 1) * b.clientWidth) / 2; const my = ((st.s - 1) * b.clientHeight) / 2;
    st.x = Math.max(-mx, Math.min(mx, st.x)); st.y = Math.max(-my, Math.min(my, st.y));
    img.current.style.transform = `translate3d(${st.x}px,${st.y}px,0) scale(${st.s})`;
    if (zoomedRef) zoomedRef.current = st.s > 1.02;
    setPct(Math.round(st.s * 100));
  }, [zoomedRef]);

  const zoomTo = useCallback((ns, cx, cy) => { // cx, cy: punto (relativo al centro de la caja) que debe quedarse quieto
    const st = S.current; ns = Math.max(1, Math.min(MAX, ns));
    const k = ns / st.s; st.x = cx - (cx - st.x) * k; st.y = cy - (cy - st.y) * k; st.s = ns;
    if (ns === 1) { st.x = 0; st.y = 0; }
    paint();
  }, [paint]);

  const rel = (e) => { const r = box.current.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]; };

  useEffect(() => {
    const b = box.current; const st = S.current;
    const wheel = (e) => { e.preventDefault(); const [cx, cy] = rel(e); zoomTo(st.s * Math.exp(-e.deltaY * 0.0022), cx, cy); };
    b.addEventListener('wheel', wheel, { passive: false });
    return () => b.removeEventListener('wheel', wheel);
  }, [zoomTo]);

  useEffect(() => () => { if (zoomedRef) zoomedRef.current = false; }, [zoomedRef]);

  const down = (e) => {
    const st = S.current; st.p.set(e.pointerId, [e.clientX, e.clientY]); st.moved = false;
    try { box.current.setPointerCapture(e.pointerId); } catch (x) { /* ignorar */ }
    if (st.p.size === 2) { const [a, c] = [...st.p.values()]; st.d0 = Math.hypot(a[0] - c[0], a[1] - c[1]); st.s0 = st.s; }
  };
  const move = (e) => {
    const st = S.current; if (!st.p.has(e.pointerId)) return;
    const prev = st.p.get(e.pointerId); st.p.set(e.pointerId, [e.clientX, e.clientY]);
    if (st.p.size === 2) {
      const [a, c] = [...st.p.values()]; const d = Math.hypot(a[0] - c[0], a[1] - c[1]);
      const r = box.current.getBoundingClientRect();
      zoomTo(st.s0 * (d / (st.d0 || 1)), (a[0] + c[0]) / 2 - r.left - r.width / 2, (a[1] + c[1]) / 2 - r.top - r.height / 2);
      st.moved = true;
    } else if (st.s > 1) {
      st.x += e.clientX - prev[0]; st.y += e.clientY - prev[1]; st.moved = true; paint();
    }
  };
  const up = (e) => {
    const st = S.current; const was = st.p.has(e.pointerId); st.p.delete(e.pointerId);
    if (!was) return;
    if (st.p.size === 1) { const [v] = [...st.p.values()]; st.p = new Map([[e.pointerId + 1000, v]]); }
    if (!st.moved && e.pointerType !== 'mouse') { // doble toque
      const now = e.timeStamp;
      if (now - st.lastTap < 320) { const [cx, cy] = rel(e); zoomTo(st.s > 1.05 ? 1 : 2.6, cx, cy); st.lastTap = 0; } else st.lastTap = now;
    }
  };
  const dbl = (e) => { if (e.pointerType === 'touch') return; const [cx, cy] = rel(e); zoomTo(S.current.s > 1.05 ? 1 : 2.6, cx, cy); };

  const step = (f) => (e) => { e.stopPropagation(); zoomTo(S.current.s * f, 0, 0); };
  return (
    <div className="relative">
      <div ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDoubleClick={dbl}
        className={`overflow-hidden rounded-2xl ${pct > 102 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`} style={{ touchAction: 'none' }}>
        <img ref={img} draggable="false" {...imgProps} className={`select-none will-change-transform ${className}`} style={{ transformOrigin: 'center', transition: 'none' }} />
      </div>
      <div className="absolute bottom-3 end-3 flex items-center gap-1 rounded-full bg-ink/70 p-1 text-white backdrop-blur" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={step(1 / 1.5)} disabled={pct <= 100} aria-label={t('zoom.out')} className="grid h-9 w-9 place-items-center rounded-full text-xl font-bold hover:bg-white/15 disabled:opacity-30">−</button>
        <button type="button" onClick={(e) => { e.stopPropagation(); zoomTo(1, 0, 0); }} aria-label={t('zoom.reset')} className="min-w-[3rem] px-1 text-xs font-bold tabular-nums hover:text-brand">{pct}%</button>
        <button type="button" onClick={step(1.5)} disabled={pct >= MAX * 100} aria-label={t('zoom.in')} className="grid h-9 w-9 place-items-center rounded-full text-xl font-bold hover:bg-white/15 disabled:opacity-30">+</button>
      </div>
    </div>
  );
}

/** Visor para las fotos de los productos del menú: al tocar la foto de cualquier producto se abre ampliada. */
export default function MenuZoom() {
  const { t } = useI18n();
  const [v, setV] = useState(null);
  const zoomed = useRef(false);

  useEffect(() => {
    const click = (e) => {
      const im = e.target;
      if (!im || im.tagName !== 'IMG' || !im.closest || !im.closest('.mi')) return;
      e.preventDefault(); e.stopPropagation();
      const card = im.closest('.mi'); const h = card.querySelector('h3');
      setV({ src: sized(im.currentSrc || im.src, 1400), alt: im.alt, name: h ? h.textContent : im.alt });
    };
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, []);

  useEffect(() => {
    if (!v) return undefined;
    const key = (e) => { if (e.key === 'Escape') setV(null); };
    window.addEventListener('keydown', key);
    document.documentElement.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.documentElement.style.overflow = ''; };
  }, [v]);

  if (!v) return null;
  return createPortal(
    <div className="lb fixed inset-0 z-[85] flex items-center justify-center bg-ink/95 p-4 text-white" role="dialog" aria-modal="true" aria-label={v.name} onClick={() => setV(null)}>
      <button type="button" onClick={() => setV(null)} aria-label={t('gal.close')} className="absolute end-4 top-4 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-xl hover:bg-brand hover:text-ink">✕</button>
      <figure className="lb-img max-h-[88svh] max-w-[min(94vw,1100px)]" onClick={(e) => e.stopPropagation()}>
        <ZoomImg zoomedRef={zoomed} src={v.src} alt={v.alt} className="max-h-[78svh] w-auto max-w-full rounded-2xl object-contain" />
        <figcaption className="mt-3 text-center text-sm text-white/70"><span className="font-bold text-white">{v.name}</span> · {t('zoom.hint')}</figcaption>
      </figure>
    </div>,
    document.body
  );
}
