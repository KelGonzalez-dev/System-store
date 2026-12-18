import { useEffect, useRef } from 'react';

// Nieve cayendo: un solo <canvas> fijo, copos pre-dibujados, pausa cuando la pestaña no se ve
// y se apaga si el usuario pidió "reducir movimiento".
export default function Snow({ on }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!on || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const cv = ref.current; const ctx = cv.getContext('2d');
    const weak = window.innerWidth < 700 || (navigator.hardwareConcurrency || 4) <= 4;
    const N = weak ? 30 : 60;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0; let H = 0; let raf = 0; let last = 0;
    // Copos de 6 puntas dibujados una sola vez (3 diseños × 3 tamaños) y reutilizados.
    const arm = (x, r, kind) => {
      x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -r); x.stroke();
      const br = (at, len, ang) => { x.beginPath(); x.moveTo(0, -r * at); x.lineTo(Math.sin(ang) * r * len, -r * at - Math.cos(ang) * r * len); x.moveTo(0, -r * at); x.lineTo(-Math.sin(ang) * r * len, -r * at - Math.cos(ang) * r * len); x.stroke(); };
      if (kind === 0) { br(0.55, 0.32, 0.9); br(0.78, 0.2, 0.9); }
      else if (kind === 1) { br(0.35, 0.28, 1.0); br(0.6, 0.38, 1.0); br(0.82, 0.2, 1.0); x.beginPath(); x.arc(0, -r * 0.18, r * 0.07, 0, 6.3); x.fill(); }
      else { br(0.7, 0.3, 0.6); x.beginPath(); x.arc(0, -r, r * 0.09, 0, 6.3); x.fill(); }
    };
    const sprites = [];
    [0, 1, 2].forEach((kind) => [9, 14, 21].forEach((r, si) => {
      const c = document.createElement('canvas'); const side = Math.ceil((r * 2 + 8) * dpr); c.width = c.height = side;
      const x = c.getContext('2d'); x.scale(dpr, dpr); x.translate(r + 4, r + 4);
      x.lineCap = 'round'; x.strokeStyle = '#fff'; x.fillStyle = '#fff'; x.lineWidth = si === 0 ? 1.3 : si === 1 ? 1.7 : 2.1;
      x.shadowColor = 'rgba(120,175,230,.95)'; x.shadowBlur = 3;
      for (let i = 0; i < 6; i++) { x.save(); x.rotate((i * Math.PI) / 3); arm(x, r, kind); x.restore(); }
      if (kind === 2) { x.beginPath(); for (let i = 0; i < 6; i++) { const an = (i * Math.PI) / 3; x.lineTo(Math.sin(an) * r * 0.32, -Math.cos(an) * r * 0.32); } x.closePath(); x.stroke(); }
      sprites.push({ c, r: r + 4, s: si });
    }));
    const dots = [4, 7].map((r) => { const c = document.createElement('canvas'); c.width = c.height = r * 2 * dpr; const x = c.getContext('2d'); x.scale(dpr, dpr); const g = x.createRadialGradient(r, r, 0, r, r, r); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(r, r, r, 0, 6.3); x.fill(); return { c, r }; });
    const flakes = [];
    const mk = (y) => {
      const k = Math.random(); const dot = k < 0.18;
      const size = Math.random() < 0.55 ? 0 : Math.random() < 0.7 ? 1 : 2;
      const sp = dot ? dots[Math.random() < 0.6 ? 0 : 1] : sprites[Math.floor(Math.random() * 3) * 3 + size];
      return { x: Math.random() * W, y, sp, dot, v: 26 + (dot ? 6 : sp.s * 20) + Math.random() * 26, ph: Math.random() * 6.3, sw: 10 + Math.random() * 22, o: 0.65 + Math.random() * 0.35, rot: Math.random() * 6.3, rs: (Math.random() - 0.5) * 1.2 };
    };
    const size = () => { W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; };
    size(); for (let i = 0; i < N; i++) flakes.push(mk(Math.random() * H));
    const frame = (t) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
      for (const f of flakes) {
        f.y += f.v * dt; f.ph += dt * 0.9; f.rot += f.rs * dt;
        const x = f.x + Math.sin(f.ph) * f.sw;
        if (f.y > H + 30) { Object.assign(f, mk(-30)); }
        ctx.globalAlpha = f.o;
        if (f.dot) { ctx.drawImage(f.sp.c, (x - f.sp.r) * dpr, (f.y - f.sp.r) * dpr); continue; }
        ctx.setTransform(Math.cos(f.rot), Math.sin(f.rot), -Math.sin(f.rot), Math.cos(f.rot), x * dpr, f.y * dpr);
        ctx.drawImage(f.sp.c, -f.sp.c.width / 2, -f.sp.c.height / 2);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      }
    };
    const vis = () => { cancelAnimationFrame(raf); last = 0; if (!document.hidden) raf = requestAnimationFrame(frame); };
    document.addEventListener('visibilitychange', vis); window.addEventListener('resize', size);
    vis();
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', size); };
  }, [on]);
  if (!on) return null;
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[45]" />;
}
