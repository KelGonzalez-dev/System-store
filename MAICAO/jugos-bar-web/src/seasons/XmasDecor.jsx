// Decoración navideña. Todo lleva la clase xm-only: solo se ve cuando <html data-season="navidad">.

// Gorro de Santa en coordenadas del logo (sobre la "J"). Va dentro del <svg> del logo.
export function Hat() {
  return (
    <g className="xm-only" transform="translate(984 330) rotate(-13 70 80) scale(1.4)" style={{ pointerEvents: 'none' }}>
      <path d="M8 84 C 14 40, 46 8, 92 22 C 82 30, 80 40, 84 52 C 92 62, 96 74, 98 84 Z" fill="#E0005B" />
      <path d="M8 84 C 14 40, 46 8, 92 22 C 82 30, 80 40, 84 52 C 92 62, 96 74, 98 84 Z" fill="url(#xmShade)" opacity=".18" />
      <rect x="0" y="76" width="108" height="19" rx="9.5" fill="#fff" />
      <circle cx="94" cy="22" r="11" fill="#fff" />
      <defs><linearGradient id="xmShade" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" /></linearGradient></defs>
    </g>
  );
}

const COLORS = ['#E0005B', '#ffd23f', '#ffffff', '#4cc9f0', '#85C223', '#ff8a3d'];

// Cadena de luces con focos que parpadean y bolas navideñas que se mecen.
export function Garland() {
  const seg = 120; const n = 13;
  let wire = 'M0 6';
  for (let i = 0; i < n; i++) wire += ` Q ${i * seg + seg / 2} 58 ${(i + 1) * seg} 6`;
  const bulbs = [];
  for (let i = 0; i < n; i++) {
    for (let k = 1; k <= 2; k++) {
      const t = k / 3;
      bulbs.push({ x: i * seg + t * seg, y: 6 + 104 * t * (1 - t), c: COLORS[(i * 2 + k) % COLORS.length], d: ((i * 2 + k) % 5) * 0.35 });
    }
  }
  return (
    <div className="xm-only pointer-events-none absolute inset-x-0 top-[5.2rem] z-[5] h-[70px] overflow-hidden sm:top-[5.6rem]" aria-hidden="true">
      <svg viewBox={`0 0 ${n * seg} 70`} preserveAspectRatio="xMidYMin slice" className="h-full w-full">
        <path d={wire} fill="none" stroke="#1d2b14" strokeOpacity=".55" strokeWidth="2.2" />
        {bulbs.map((b, i) => (
          <g key={i} className="xm-bulb" style={{ animationDelay: `${b.d}s`, color: b.c }}>
            <rect x={b.x - 3} y={b.y - 1} width="6" height="6" rx="1" fill="#2a2a2a" />
            <path d={`M${b.x - 5} ${b.y + 4} h10 l-2.5 13 a2.5 2.5 0 0 1 -5 0 z`} fill="currentColor" />
            <circle cx={b.x - 1.5} cy={b.y + 9} r="1.6" fill="#fff" opacity=".7" />
          </g>
        ))}
      </svg>
    </div>
  );
}

function Bauble({ c1, c2, className = '', len = 70, d = 0 }) {
  return (
    <div className={`xm-only xm-swing pointer-events-none absolute z-[5] ${className}`} style={{ animationDelay: `${d}s` }} aria-hidden="true">
      <svg viewBox="0 0 60 120" className="block h-full w-full" style={{ overflow: 'visible' }}>
        <line x1="30" y1={-len} x2="30" y2="22" stroke="#d8d8d8" strokeOpacity=".8" strokeWidth="1.4" />
        <rect x="24" y="18" width="12" height="9" rx="2" fill="#e2b84a" />
        <circle cx="30" cy="68" r="38" fill={c1} />
        <circle cx="30" cy="92" r="4" fill={c2} /><circle cx="44" cy="84" r="3.4" fill={c2} /><circle cx="16" cy="84" r="3.4" fill={c2} /><circle cx="30" cy="68" r="4.5" fill={c2} opacity=".9" />
        <ellipse cx="19" cy="50" rx="7" ry="11" fill="#fff" opacity=".55" transform="rotate(25 19 50)" />
      </svg>
    </div>
  );
}

export function HeroBaubles() {
  return (
    <>
      <Bauble c1="#E0005B" c2="#ffd23f" len={60} className="end-[6%] top-[7.4rem] hidden h-[84px] w-[42px] sm:block" />
      <Bauble c1="#ffd23f" c2="#E0005B" len={90} d={0.8} className="end-[15%] top-[7rem] hidden h-[70px] w-[35px] sm:block" />
      <Bauble c1="#903172" c2="#fff" len={70} d={1.5} className="start-[46%] top-[7rem] hidden h-[76px] w-[38px] lg:block" />
    </>
  );
}

export function XmasIcon({ kind, className = '' }) {
  const p = { viewBox: '0 0 64 64', className, 'aria-hidden': true };
  if (kind === 'gift') return (
    <svg {...p}><rect x="8" y="26" width="48" height="32" rx="4" fill="#E0005B" /><rect x="5" y="19" width="54" height="12" rx="4" fill="#ff3c85" /><rect x="28" y="19" width="8" height="39" fill="#ffd23f" />
      <path d="M32 19 C 20 4, 8 12, 20 19 Z M32 19 C 44 4, 56 12, 44 19 Z" fill="#ffd23f" /></svg>);
  if (kind === 'tree') return (
    <svg {...p}><rect x="27" y="50" width="10" height="10" rx="2" fill="#8a5a2b" /><path d="M32 4 L50 26 H40 L54 42 H10 L24 26 H14 Z" fill="#2e9b3e" /><path d="M32 18 L48 40 H14 Z" fill="#3fbf52" opacity=".5" /><path d="M32 4l3 7 7 .5-5.4 4.6 1.8 7L32 19l-6.4 4.1 1.8-7L22 11.5l7-.5z" fill="#ffd23f" />
      <circle cx="26" cy="36" r="2.6" fill="#E0005B" /><circle cx="39" cy="32" r="2.6" fill="#ffd23f" /><circle cx="32" cy="45" r="2.6" fill="#fff" /></svg>);
  if (kind === 'bell') return (
    <svg {...p}><path d="M32 8 C 18 8, 16 22, 16 32 C 16 42, 10 46, 8 50 H56 C 54 46, 48 42, 48 32 C 48 22, 46 8, 32 8 Z" fill="#ffd23f" /><path d="M24 14 C 20 20, 20 30, 21 38" stroke="#fff" strokeOpacity=".6" strokeWidth="3" fill="none" strokeLinecap="round" /><circle cx="32" cy="54" r="5" fill="#d99a1b" /><circle cx="32" cy="7" r="3.5" fill="#d99a1b" /></svg>);
  if (kind === 'cane') return (
    <svg {...p}><path d="M22 58 V24 C 22 10, 44 8, 44 22" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" /><path d="M22 58 V24 C 22 10, 44 8, 44 22" fill="none" stroke="#E0005B" strokeWidth="11" strokeLinecap="round" strokeDasharray="6 8.5" /></svg>);
  return (
    <svg {...p}><path d="M32 4 L38 24 L58 24 L42 36 L48 56 L32 44 L16 56 L22 36 L6 24 L26 24 Z" fill="#ffd23f" /></svg>);
}

export function HeroIcons() {
  return (
    <>
      <XmasIcon kind="gift" className="xm-only animate-floaty absolute -end-[3%] top-[14%] w-[13%] max-w-[84px] drop-shadow-lg" />
      <XmasIcon kind="tree" className="xm-only animate-floaty2 absolute -start-[8%] bottom-[38%] hidden w-[14%] max-w-[92px] drop-shadow-lg sm:block" />
      <XmasIcon kind="bell" className="xm-only xm-swing absolute end-[22%] -top-[7%] hidden w-[9%] max-w-[58px] drop-shadow-lg sm:block" />
      <XmasIcon kind="cane" className="xm-only animate-floaty absolute -end-[5%] bottom-[22%] hidden w-[8%] max-w-[50px] rotate-12 drop-shadow-lg sm:block" />
      <XmasIcon kind="star" className="xm-only xm-twinkle absolute start-[18%] -top-[8%] w-[6%] max-w-[36px]" />
    </>
  );
}
