import { Hat } from '../seasons/XmasDecor';
import { LP, LOGO_VB, MARK_VB, LOGO_CENTER, BRAND } from '../data/brandLogo';

// Logo oficial de Jugos Bar (manual de marca, Pimienta Studio). Los trazados vienen del PDF: no se redibujan ni se deforman.
// tone="auto"   -> (por defecto) a color, o en blanco cuando el fondo es el verde corporativo del tema claro.
// tone="color"  -> colores corporativos (verde, magenta y cereza) sobre fondos claros u oscuros.
// tone="white"  -> versión en blanco para fondos de color corporativo (el símbolo va al ~40 % de opacidad, como indica el manual).
// tone="current"-> un solo color (el del texto).
const G = BRAND.verde;
const M = BRAND.magenta;
const COLOR = { J: G, u: G, g: G, ring: G, s: G, leaf: G, B: M, a: M, r: M, straw: M, cherry: BRAND.cereza };
const WORD = ['J', 'u', 'g', 'ring', 's', 'leaf', 'B', 'a', 'r', 'straw', 'cherry'];
const SYMBOL = new Set(['ring', 'straw', 'cherry']);

const GROUP = { J: 'g', u: 'g', g: 'g', ring: 'g', s: 'g', leaf: 'g', B: 'm', a: 'm', r: 'm', straw: 's', cherry: 'c' };

const paint = (k, tone) => {
  // auto: sigue el contexto (color sobre oscuro/blanco, blanco sobre el verde del tema claro) mediante variables CSS
  if (tone === 'auto') return { style: { fill: `var(--lg-${GROUP[k]})`, ...(k === 'ring' || k === 'cherry' ? { fillOpacity: 'var(--lg-sym, 1)' } : {}) } };
  if (tone === 'color') return { fill: COLOR[k] };
  const fill = tone === 'white' ? '#fff' : 'currentColor';
  return SYMBOL.has(k) && tone === 'white' && k !== 'straw' ? { fill, fillOpacity: 0.8 } : { fill };
};

export default function Logo({ className = '', label = 'Jugos Bar', tone = 'auto' }) {
  return (
    <svg viewBox={LOGO_VB} className={className} role="img" aria-label={label} style={{ overflow: 'visible' }}>
      {WORD.map((k) => <path key={k} d={LP[k]} {...paint(k, tone)} />)}
      <Hat />
    </svg>
  );
}

// Ícono de marca (aro + pajilla + cereza)
export function Mark({ className = '', tone = 'auto' }) {
  return (
    <svg viewBox={MARK_VB} className={className} aria-hidden="true">
      {['ring', 'straw', 'cherry'].map((k) => <path key={k} d={LP[k]} {...paint(k, tone)} />)}
    </svg>
  );
}

const DROPS = [
  [-96, -118, 7, 0], [-62, -150, 5, 0.03], [-24, -164, 8, 0.05], [18, -158, 6, 0.02], [58, -146, 9, 0.06],
  [96, -112, 6, 0.04], [-122, -78, 5, 0.07], [124, -70, 7, 0.01], [-40, -122, 4, 0.09], [44, -128, 4, 0.08],
  [-8, -186, 5, 0.1], [78, -170, 4, 0.12],
];
const TONES = ['#ffffff', '#f4ffd6', '#ffffff', '#fbffe8'];

// Aparece con rebote desde el centro (cx, cy). 'total' = duración desde el inicio, 'delay' = cuándo arranca
function Pop({ cx, cy, total, delay, children }) {
  const k = delay / total;
  const dur = `${total}s`;
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <g>
        <animateTransform attributeName="transform" type="scale" dur={dur} begin="0s" fill="freeze" calcMode="linear"
          keyTimes={`0;${k.toFixed(3)};${(k + (1 - k) * 0.7).toFixed(3)};1`} values="0.2;0.2;1.1;1" />
        <g transform={`translate(${-cx} ${-cy})`}>
          <g>
            <animate attributeName="opacity" dur={dur} begin="0s" fill="freeze" keyTimes={`0;${k.toFixed(3)};${(k + (1 - k) * 0.5).toFixed(3)};1`} values="0;0;1;1" />
            {children}
          </g>
        </g>
      </g>
    </g>
  );
}

// Logo animado del cargador (fondo verde corporativo, versión en blanco)
export function LogoLoader({ ringRef }) {
  const { cx, cy } = LOGO_CENTER;
  return (
    <svg viewBox={LOGO_VB} className="ld-svg" role="img" aria-label="Jugos Bar" fill="#fff" style={{ overflow: 'visible' }}>
      <g style={{ '--d': '1.4s', '--fx': '-34px', '--fy': '0px' }} className="ld-in"><path d={LP.J} /><Hat /></g>
      <g style={{ '--d': '1.48s', '--fx': '-30px', '--fy': '0px' }} className="ld-in"><path d={LP.u} /></g>
      <g style={{ '--d': '1.56s', '--fx': '-26px', '--fy': '0px' }} className="ld-in"><path d={LP.g} /></g>
      <g style={{ '--d': '1.64s', '--fx': '34px', '--fy': '0px' }} className="ld-in"><path d={LP.s} /></g>

      {/* Aro y cereza: animación SMIL nativa del SVG (funciona en iPhone/Safari). Sin animación quedan visibles y completos. */}
      <Pop cx={cx} cy={cy} total={1.0} delay={0.2}><path ref={ringRef} d={LP.ring} fill="#fff" fillOpacity=".8" /></Pop>
      <Pop cx={cx} cy={cy} total={1.7} delay={1.2}><path d={LP.cherry} fill="#fff" fillOpacity=".65" /></Pop>

      <circle className="ld-ripple" cx={cx} cy={cy} r="22" style={{ '--d': '1.32s' }} />
      <circle className="ld-ripple" cx={cx} cy={cy} r="22" style={{ '--d': '1.5s' }} />

      <g className="ld-straw"><path d={LP.straw} /></g>

      {DROPS.map(([tx, ty, r, dl], i) => (
        <circle key={i} className="ld-drop" cx={cx} cy={cy} r={r} fill={TONES[i % 4]} style={{ '--tx': `${tx}px`, '--ty': `${ty}px`, '--d': `${(1.34 + dl).toFixed(2)}s` }} />
      ))}

      <g style={{ '--d': '1.9s', '--fx': '0px', '--fy': '26px' }} className="ld-in">
        <path d={LP.B} /><path d={LP.a} /><path d={LP.r} />
      </g>
      <g style={{ '--d': '2.05s', '--fx': '-24px', '--fy': '0px' }} className="ld-in"><path d={LP.leaf} /></g>
    </svg>
  );
}
