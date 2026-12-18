import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useStore } from '../hooks/useStore';
import Reveal from '../components/Reveal';
import Photo from '../components/Photo';
import { Icon } from '../components/Icons';
import { useI18n } from '../i18n';
import { ZoomImg } from '../components/Zoom';

function Lightbox({ list, i, onClose, onGo }) {
  const { t, tr } = useI18n();
  const g = list[i];
  const alt = tr(g.alt);
  const sx = useRef(0);
  const zoomed = useRef(false);

  // precarga la foto anterior y la siguiente para que pasar de una a otra sea instantáneo
  useEffect(() => {
    [1, -1].forEach((d) => {
      const o = list[(i + d + list.length) % list.length];
      if (o) { const im = new Image(); im.src = o.srcL || o.src; }
    });
  }, [i, list]);

  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onGo(1);
      if (e.key === 'ArrowLeft') onGo(-1);
    };
    window.addEventListener('keydown', key);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', key);
      document.documentElement.style.overflow = '';
    };
  }, [onClose, onGo]);

  return createPortal(
    <div className="lb fixed inset-0 z-[85] flex items-center justify-center bg-ink/95 p-4" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}
      onTouchStart={(e) => { sx.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (zoomed.current) return; const d = e.changedTouches[0].clientX - sx.current; if (Math.abs(d) > 50) onGo(d < 0 ? 1 : -1); }}>
      <button type="button" onClick={onClose} aria-label={t('gal.close')} className="absolute end-4 top-4 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-brand hover:text-ink"><Icon name="close" /></button>
      <button type="button" onClick={(e) => { e.stopPropagation(); onGo(-1); }} aria-label={t('gal.prev')} className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-brand hover:text-ink"><Icon name="arrowLeft" flip={false} /></button>
      <button type="button" onClick={(e) => { e.stopPropagation(); onGo(1); }} aria-label={t('gal.next')} className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-brand hover:text-ink"><Icon name="arrow" flip={false} /></button>
      <figure key={i} className="lb-img max-h-[86svh] max-w-[min(92vw,1100px)]" onClick={(e) => e.stopPropagation()}>
        <ZoomImg key={i} zoomedRef={zoomed} src={g.srcL || g.src} srcSet={g.srcL && g.w ? `${g.srcL} 2000w, ${g.src} ${g.w}w` : undefined} sizes="(min-width: 1100px) 1100px, 92vw" alt={alt} className="max-h-[80svh] w-auto max-w-full rounded-3xl" />
        <figcaption className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-sm text-white/70">
          <span>{alt} · {i + 1} / {list.length}</span>
          <a href={g.src} target="_blank" rel="noopener noreferrer" className="font-bold text-brand underline-offset-4 hover:underline">{t('gal.hq')}</a>
        </figcaption>
      </figure>
    </div>,
    document.body
  );
}

const SIZES = ['w-56 sm:w-72', 'w-64 sm:w-96', 'w-52 sm:w-64', 'w-60 sm:w-80'];
const TILT = ['-rotate-2', 'rotate-1', 'rotate-2', '-rotate-1'];

/** Fila que se mueve sola y también se arrastra con el dedo o el mouse (con inercia). */
function Row({ gallery, order, rev, speed, onOpen }) {
  const { t, tr } = useI18n();
  const list = order.map((idx) => ({ ...gallery[idx], idx }));
  const wrap = useRef(null);
  const track = useRef(null);
  const one = useRef(null);
  const S = useRef({ x: 0, v: 0, setW: 0, down: false, id: null, startX: 0, lastX: 0, lastT: 0, dragged: false, hold: 0, visible: false, raf: 0, t0: 0, paused: 0 });

  useEffect(() => {
    const el = wrap.current, tr = track.current, st = S.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dir = rev ? 1 : -1;
    const norm = () => { if (st.setW > 0) { st.x = ((st.x % st.setW) - st.setW) % st.setW; } };
    const paint = () => { tr.style.transform = `translate3d(${st.x.toFixed(1)}px,0,0)`; };
    const measure = () => { st.setW = one.current ? one.current.offsetWidth : 0; if (rev && st.x === 0) st.x = -st.setW / 2; norm(); paint(); };
    const tick = (t) => {
      const dt = Math.min(0.05, (t - (st.t0 || t)) / 1000);
      st.t0 = t;
      if (!st.down) {
        const auto = reduce || st.paused > 0 || t < st.hold ? 0 : dir * (st.setW / speed);
        st.x += (auto + st.v) * dt;
        st.v *= Math.exp(-3.2 * dt); // inercia
        if (Math.abs(st.v) < 4) st.v = 0;
        norm(); paint();
      }
      st.raf = st.visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };
    const start = () => { if (!st.raf && st.visible && !document.hidden) { st.t0 = 0; st.raf = requestAnimationFrame(tick); } };

    const io = new IntersectionObserver(([e]) => { st.visible = e.isIntersecting; if (st.visible) start(); }, { rootMargin: '120px' });
    io.observe(el);
    const ro = new ResizeObserver(measure);
    ro.observe(one.current);
    const onVis = () => start();
    document.addEventListener('visibilitychange', onVis);

    const down = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      st.down = true; st.dragged = false; st.id = e.pointerId; st.startX = st.lastX = e.clientX; st.lastT = e.timeStamp; st.v = 0;
    };
    const move = (e) => {
      if (!st.down || e.pointerId !== st.id) return;
      const dx = e.clientX - st.lastX;
      if (!st.dragged && Math.abs(e.clientX - st.startX) > 6) { st.dragged = true; try { el.setPointerCapture(e.pointerId); } catch (x) { /* ignorar */ } el.classList.add('is-drag'); }
      if (!st.dragged) return;
      const dtm = Math.max(1, e.timeStamp - st.lastT);
      st.v = 0.8 * st.v + 0.2 * ((dx / dtm) * 1000); // px/s suavizado
      st.x += dx; norm(); paint();
      st.lastX = e.clientX; st.lastT = e.timeStamp;
    };
    const up = (e) => {
      if (!st.down || e.pointerId !== st.id) return;
      st.down = false;
      el.classList.remove('is-drag');
      if (e.timeStamp - st.lastT > 90) st.v = 0; // se detuvo antes de soltar
      st.v = Math.max(-2600, Math.min(2600, st.v));
      st.hold = performance.now() + 1800; // después de tocarla, espera un momento antes de volver a moverse sola
      setTimeout(() => { st.dragged = false; }, 60);
      start();
    };
    const wheel = (e) => { // trackpad / rueda horizontal
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); st.x -= e.deltaX; st.v = 0; st.hold = performance.now() + 1500; norm(); paint(); start(); }
    };
    const enter = () => { st.paused++; };
    const leave = () => { st.paused = Math.max(0, st.paused - 1); st.hold = performance.now() + 600; };
    const click = (e) => { if (st.dragged) { e.preventDefault(); e.stopPropagation(); } };

    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', wheel, { passive: false });
    el.addEventListener('click', click, true);
    el.addEventListener('mouseenter', enter);
    el.addEventListener('mouseleave', leave);
    el.addEventListener('focusin', enter);
    el.addEventListener('focusout', leave);
    measure();
    return () => {
      cancelAnimationFrame(st.raf); st.raf = 0; io.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'wheel', 'click', 'mouseenter', 'mouseleave', 'focusin', 'focusout'].forEach((n) => el.removeEventListener(n, { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, wheel, click, mouseenter: enter, mouseleave: leave, focusin: enter, focusout: leave }[n], n === 'click' ? true : undefined));
    };
  }, [rev, speed, list.length]);

  return (
    <div ref={wrap} dir="ltr" className="gal-row-wrap cursor-grab touch-pan-y select-none overflow-hidden py-4 [&.is-drag]:cursor-grabbing" role="region" aria-label={t('gal.region')}>
      <div ref={track} className="flex w-max will-change-transform">
        {[0, 1].map((rep) => (
          <div key={rep} ref={rep === 0 ? one : null} className="flex shrink-0 gap-4 pr-4 sm:gap-6 sm:pr-6" aria-hidden={rep === 1}>
            {list.map((g, n) => (
              <button key={`${rep}-${g.id}`} type="button" tabIndex={rep === 1 ? -1 : 0} onClick={() => onOpen(g.idx)} aria-label={t('gal.see', { alt: tr(g.alt) })}
                className={`tile group relative h-56 shrink-0 overflow-hidden rounded-[1.75rem] bg-card shadow-[0_18px_40px_-20px_rgba(0,0,0,.5)] transition-[transform,box-shadow] duration-500 hover:z-10 hover:rotate-0 hover:scale-[1.04] sm:h-80 ${SIZES[(n + (rev ? 1 : 0)) % 4]} ${TILT[(n + (rev ? 2 : 0)) % 4]}`}>
                <Photo src={g.thumb || g.src} w={800} alt={tr(g.alt)} pos={g.pos} className="tile-img pointer-events-none absolute inset-0 h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-3 start-3 flex translate-y-3 items-center gap-2 rounded-full bg-brand px-3 py-1.5 text-xs font-bold text-ink opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100">{tr(g.alt)}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Ventana con TODAS las fotos en cuadrícula. */
function GalleryAll({ gallery, onPick, onClose, lbOpen }) {
  const { t, tr } = useI18n();
  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape' && !lbOpen) onClose(); };
    window.addEventListener('keydown', key);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.documentElement.style.overflow = prev; };
  }, [onClose, lbOpen]);

  return createPortal(
    <div className="lb fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-ink/97 text-white" role="dialog" aria-modal="true" aria-label={t('gal.all')}>
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-ink/90 px-4 py-4 backdrop-blur sm:px-8">
        <div>
          <p className="font-display text-2xl font-extrabold uppercase sm:text-3xl">{t('gal.all')}</p>
          <p className="text-sm text-white/60">{t('gal.count', { n: gallery.length })}</p>
        </div>
        <button type="button" onClick={onClose} aria-label={t('gal.closeAll')} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-brand hover:text-ink"><Icon name="close" /></button>
      </div>
      <div className="columns-2 gap-3 px-3 pb-10 pt-2 sm:columns-3 sm:gap-4 sm:px-8 lg:columns-4">
        {gallery.map((g, i) => (
          <button key={g.id} type="button" onClick={() => onPick(i)} aria-label={t('gal.see', { alt: tr(g.alt) })} className="group mb-3 block w-full overflow-hidden rounded-2xl bg-white/5 sm:mb-4">
            <img src={g.thumb || g.src} alt={tr(g.alt)} loading="lazy" decoding="async" draggable="false" className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]" />
          </button>
        ))}
      </div>
    </div>,
    document.body
  );
}

export default function Galeria() {
  const { t, lines } = useI18n();
  const [sel, setSel] = useState(null);
  const [all, setAll] = useState(false);
  const { gallery, socials } = useStore();
  const ig = socials.find((s) => s.on && s.kind === 'instagram');
  const n = gallery.length;
  const go = useCallback((d) => setSel((s) => (s === null || n === 0 ? s : (s + d + n) % n)), [n]);
  const close = useCallback(() => setSel(null), []);
  const closeAll = useCallback(() => setAll(false), []);
  const a = Array.from({ length: n }, (_, i) => i);
  const b = [...a].reverse().map((v, i) => (v + 2) % n);

  return (
    <section id="galeria" className="cv-auto relative overflow-hidden bg-s1 py-20 text-fg sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="eyebrow">{t('gal.eyebrow')}</p>
            <h2 className="h-display mt-5 text-5xl sm:text-7xl lg:text-8xl">{lines('gal.h2')}</h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="max-w-xs text-fg/65">{t('gal.p')}</p>
          </Reveal>
        </div>
      </div>

      <div className="mt-12 space-y-2">
        {n > 0 && <Row gallery={gallery} order={a} speed={Math.max(30, n * 9)} onOpen={setSel} />}
        {n > 0 && <Row gallery={gallery} order={b} rev speed={Math.max(36, n * 11)} onOpen={setSel} />}
      </div>

      <Reveal className="container-x mt-12 flex flex-wrap items-center justify-center gap-4">
        {n > 0 && <button type="button" onClick={() => setAll(true)} className="btn btn-line px-8 py-4"><Icon name="grid" className="h-4 w-4" />{t('gal.openAll')} ({n})</button>}
        <a href="#/menu" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('jb:go', { detail: '#/menu' })); }} className="btn btn-green px-8 py-4">{t('gal.cta')}<Icon name="arrow" className="h-4 w-4" /></a>
        {ig && <a href={ig.url} target="_blank" rel="noopener noreferrer" className="btn-alt"><Icon name="instagram" className="h-5 w-5" />{ig.label}</a>}
      </Reveal>

      {all && <GalleryAll gallery={gallery} onPick={setSel} onClose={closeAll} lbOpen={sel !== null} />}
      {sel !== null && gallery[sel] && <Lightbox list={gallery} i={sel} onClose={close} onGo={go} />}
    </section>
  );
}
