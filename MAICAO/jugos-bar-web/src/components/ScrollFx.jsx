import { useEffect, useRef } from 'react';
import { subscribeScroll } from '../hooks/scrollBus';

// Animaciones de scroll ligeras (una sola escucha de scroll con requestAnimationFrame):
//  - barra de progreso de lectura arriba de la página
//  - parallax suave en elementos con data-par="velocidad" (solo se calculan los que están en pantalla)
//  - desvanecido al bajar en elementos con data-fade
// Se desactivan solas si el usuario pidió "reducir movimiento".
export default function ScrollFx() {
  const bar = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const live = new Set();
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? live.add(e.target) : live.delete(e.target))), { rootMargin: '15% 0px' });
    const seen = new WeakSet();
    const scan = () => document.querySelectorAll('[data-par],[data-fade]').forEach((el) => { if (!seen.has(el)) { seen.add(el); io.observe(el); } });
    scan();
    let raf = 0;
    const mo = new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); });
    mo.observe(document.body, { childList: true, subtree: true });

    const off = subscribeScroll((y) => {
      const vh = window.innerHeight;
      if (bar.current) {
        const max = document.documentElement.scrollHeight - vh;
        bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, y / max)) : 0})`;
      }
      live.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (el.dataset.par) {
          const ty = el.__ty || 0;
          const center = r.top - ty + r.height / 2;
          const next = Math.round((vh / 2 - center) * parseFloat(el.dataset.par) * 10) / 10;
          el.__ty = next;
          el.style.transform = `translate3d(0, ${next}px, 0)`;
        }
        if (el.dataset.fade !== undefined) {
          const k = Math.min(1, Math.max(0, y / (vh * 0.85)));
          el.style.opacity = String(1 - k * 0.75);
        }
      });
    });
    return () => { off(); io.disconnect(); mo.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return <div ref={bar} aria-hidden="true" className="sfx-bar pointer-events-none fixed inset-x-0 top-0 z-[120] h-[3px] origin-left scale-x-0 bg-brand rtl:origin-right" style={{ willChange: 'transform' }} />;
}
