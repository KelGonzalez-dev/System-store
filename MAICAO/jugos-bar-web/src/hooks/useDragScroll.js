import { useEffect } from 'react';

// Permite arrastrar con el mouse un carrusel que ya se desplaza con el dedo o el trackpad.
// En celular no hace nada (el scroll táctil nativo ya funciona).
export default function useDragScroll(ref, deps = []) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const st = { down: false, drag: false, id: null, x0: 0, s0: 0 };

    const down = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      st.down = true; st.drag = false; st.id = e.pointerId; st.x0 = e.clientX; st.s0 = el.scrollLeft;
    };
    const move = (e) => {
      if (!st.down || e.pointerId !== st.id) return;
      const dx = e.clientX - st.x0;
      if (!st.drag && Math.abs(dx) > 5) {
        st.drag = true;
        try { el.setPointerCapture(e.pointerId); } catch (x) { /* ignorar */ }
        el.style.scrollSnapType = 'none';
        el.style.scrollBehavior = 'auto';
        el.style.userSelect = 'none';
        el.style.cursor = 'grabbing';
      }
      if (st.drag) el.scrollLeft = st.s0 - dx;
    };
    const up = (e) => {
      if (!st.down || e.pointerId !== st.id) return;
      st.down = false;
      if (st.drag) {
        el.style.scrollSnapType = '';
        el.style.scrollBehavior = '';
        el.style.userSelect = '';
        el.style.cursor = '';
        setTimeout(() => { st.drag = false; }, 60);
      }
    };
    const click = (e) => { if (st.drag) { e.preventDefault(); e.stopPropagation(); } };
    const dragstart = (e) => e.preventDefault();

    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('click', click, true);
    el.addEventListener('dragstart', dragstart);
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('click', click, true);
      el.removeEventListener('dragstart', dragstart);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
