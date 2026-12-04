const P = {
  arrow: (<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>),
  arrowLeft: (<><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></>),
  arrowUp: (<><path d="M12 19V5" /><path d="m6 11 6-6 6 6" /></>),
  menu: (<><path d="M4 8h16" /><path d="M4 16h16" /></>),
  close: (<><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>),
  plus: (<><path d="M12 5v14" /><path d="M5 12h14" /></>),
  minus: (<path d="M5 12h14" />),
  pin: (<><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>),
  instagram: (<><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></>),
  search: (<><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>),
  bag: (<><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>),
  swap: (<><path d="M7 4 3 8l4 4" /><path d="M3 8h14" /><path d="m17 20 4-4-4-4" /><path d="M21 16H7" /></>),
  check: (<path d="m5 12.5 4.5 4.5L19 7.5" />),
  sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>),
  moon: (<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />),
  edit: (<><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" /><path d="m13.5 6.5 4 4" /></>),
  image: (<><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="1.8" /><path d="m4 18 5-5 4 4 3-3 4 4" /></>),
  upload: (<><path d="M12 16V4" /><path d="m7 9 5-5 5 5" /><path d="M5 20h14" /></>),
  logout: (<><path d="M9 4H5v16h4" /><path d="M16 8l4 4-4 4" /><path d="M20 12H9" /></>),
  grid: (<><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></>),
  tag: (<><path d="M3 12V4h8l10 10-8 8L3 12Z" /><circle cx="7.5" cy="8.5" r="1.3" /></>),
  eye: (<><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>),
  up: (<path d="m6 15 6-6 6 6" />),
  down: (<path d="m6 9 6 6 6-6" />),
  star: (<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />),
  lock: (<><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>),
  reset: (<><path d="M4 12a8 8 0 1 0 3-6.2" /><path d="M4 4v5h5" /></>),
  facebook: (<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.3.2-.5.5-.5Z" />),
  tiktok: (<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.5 2.6 2.3 4.1 5 4.3" />),
  youtube: (<><rect x="3" y="6" width="18" height="12" rx="4" /><path d="m10.5 9.5 4 2.5-4 2.5v-5Z" /></>),
  xnet: (<><path d="M5 5l14 14" /><path d="M19 5 5 19" /></>),
  web: (<><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c3 3 3 15 0 18-3-3-3-15 0-18Z" /></>),
  phone: (<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />),
  link: (<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>),
  copy: (<><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></>),
  list: (<><path d="M9 6h11" /><path d="M9 12h11" /><path d="M9 18h11" /><circle cx="4.5" cy="6" r="1" /><circle cx="4.5" cy="12" r="1" /><circle cx="4.5" cy="18" r="1" /></>),
  coffee: (<><path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9Z" /><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" /><path d="M8 3v2M11 3v2M14 3v2" /></>),
  parfait: (<><path d="M6 4h12v4a6 6 0 0 1-12 0V4Z" /><path d="M6 8h12" /><path d="M12 14v6M8 20h8" /></>),
  sandwichLine: (<><path d="M4 9c0-3 4-5 8-5s8 2 8 5H4Z" /><path d="M3 12h18" /><path d="M5 15h14" /><path d="M5 17h14v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-1Z" /></>),
  burger: (<><path d="M4 10a8 6 0 0 1 16 0H4Z" /><path d="M3 13h18" /><path d="M4 16h16" /><path d="M5 16v1a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-1" /></>),
  hotdog: (<><rect x="2.5" y="8" width="19" height="8" rx="4" /><path d="M6 12c2-2 3 2 6 0s4 2 6 0" /></>),
  fries: (<><path d="M6 10h12l-1.5 10h-9L6 10Z" /><path d="M8 10V4M11 10V3M14 10V4M17 10V6" /></>),
  drumstick: (<><circle cx="15" cy="9" r="5.5" /><path d="m11 13-5 5" /><circle cx="5" cy="19" r="1.3" /><circle cx="8" cy="20" r="1.3" /></>),
  grill: (<><path d="M4 10h16" /><path d="M5 10a7 7 0 0 0 14 0" /><path d="m8 19-1 2M16 19l1 2" /><path d="M9 4c0 1 1 1 1 2M13 4c0 1 1 1 1 2" /></>),
  platter: (<><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /></>),
  corn: (<><path d="M12 3c3 2 4 6 4 10s-1 6-4 8c-3-2-4-4-4-8s1-8 4-10Z" /><path d="M8.5 9h7M8 13h8M9 17h6M12 3v18" /></>),
  salad: (<><path d="M3 12h18a9 8 0 0 1-18 0Z" /><path d="M8 12c0-3 2-5 5-5 0 3-2 5-5 5Z" /><path d="M15 12c0-2 1-3 3-4" /></>),
  skewer: (<><path d="M4 20 20 4" /><circle cx="9" cy="15" r="2.3" /><circle cx="14" cy="10" r="2.3" /></>),
  kids: (<><circle cx="12" cy="12" r="9" /><path d="M8.5 14.5a4.5 4 0 0 0 7 0" /><circle cx="9" cy="10" r=".7" fill="currentColor" /><circle cx="15" cy="10" r=".7" fill="currentColor" /></>),
  can: (<><path d="M8 4h8v2l1 2v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l1-2V4Z" /><path d="M7 11h10" /></>),
  juiceAdd: (<><path d="M7 8h10l-1 12H8L7 8Z" /><path d="m13 8 2-5" /><path d="M12 11.5v5M9.5 14h5" /></>),
  foodAdd: (<><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></>),
  juice: (<><path d="M7 8h10l-1 12H8L7 8Z" /><path d="m13 8 2-5" /><path d="M7.5 12h9" /></>),
  leaf: (<><path d="M5 19c0-8 5-14 15-14 0 9-5 15-13 15" /><path d="M5 19 13 11" /></>),
  drop: (<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />),
  shakeLine: (<><path d="M6 8h12l-1.5 12h-9L6 8Z" /><path d="M5 8c0-3 3-4 7-4s7 1 7 4" /><path d="m13 4 2-2" /></>),
  trash: (<><path d="M4 7h16" /><path d="M9 7V4h6v3" /><path d="M6 7l1 13h10l1-13" /></>),
};

const CAT_ICONS = [
  ['premium', 'star'], ['detox', 'leaf'], ['combinado', 'drop'], ['jugo', 'juice'], ['batido', 'shakeLine'],
  ['coffee', 'coffee'], ['parfait', 'parfait'], ['sandwich', 'sandwichLine'], ['hamburguesa', 'burger'], ['perro', 'hotdog'],
  ['salchipapa', 'fries'], ['alita', 'drumstick'], ['asado', 'grill'], ['picada', 'platter'], ['desgranado', 'corn'],
  ['ensalada', 'salad'], ['picar', 'skewer'], ['infantil', 'kids'], ['bebida', 'can'], ['plato', 'platter'], ['fruta', 'leaf'], ['postre', 'parfait'],
];

const flat = (name) => String(name || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export const catIcon = (name) => {
  const n = flat(name);
  if (n.includes('adicional')) return n.includes('jugo') ? 'juiceAdd' : 'foodAdd';
  const hit = CAT_ICONS.find(([k]) => n.includes(k));
  return hit ? hit[1] : 'tag';
};

export const dishKind = (catName, fallback) => {
  const n = flat(catName);
  if (n.includes('adicional')) return { type: 'extra' };
  if (n.includes('coffee')) return { type: 'shake', color: '#7a4b2a' };
  if (n.includes('parfait')) return { type: 'parfait' };
  if (n.includes('sandwich')) return { type: 'sandwich' };
  if (n.includes('hamburguesa')) return { type: n.includes('pollo') ? 'chickenburger' : 'burger' };
  if (n.includes('perro')) return { type: 'hotdog' };
  if (n.includes('salchipapa')) return { type: 'fries' };
  if (n.includes('alita')) return { type: 'drumstick' };
  if (n.includes('asado')) return { type: 'grill' };
  if (n.includes('picada')) return { type: 'platter' };
  if (n.includes('desgranado')) return { type: 'corn' };
  if (n.includes('ensalada')) return { type: 'salad' };
  if (n.includes('picar')) return { type: 'skewer' };
  if (n.includes('infantil')) return { type: 'kids' };
  if (n.includes('bebida')) return { type: 'can' };
  if (n.includes('batido')) return { type: 'shake' };
  if (n.includes('detox')) return { type: 'cup', color: '#85c223' };
  if (n.includes('jugo')) return { type: 'cup' };
  return { type: fallback || 'cup' };
};

const DIRECTIONAL = new Set(['arrow', 'arrowLeft']);
// Las flechas se espejan en idiomas de derecha a izquierda (árabe). flip={false} las deja fijas.
export const Icon = ({ name, className = 'h-5 w-5', stroke = 1.8, flip = true }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={`${className}${flip && DIRECTIONAL.has(name) ? ' rtl-flip' : ''}`} aria-hidden="true">
    {P[name]}
  </svg>
);

export const WhatsAppIcon = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.2 15.03l-.3-.18-3 .8.8-2.9-.2-.3A8.1 8.1 0 0 1 12.04 3.8Zm-3 3.9c-.2 0-.5.07-.75.35-.25.27-1 1-1 2.4s1 2.8 1.15 3c.14.2 2 3.2 4.9 4.35 2.4.95 2.9.76 3.4.7.5-.05 1.65-.67 1.9-1.32.23-.65.23-1.2.16-1.32-.07-.12-.26-.2-.55-.34-.28-.15-1.65-.82-1.9-.9-.26-.1-.45-.15-.63.14-.2.28-.72.9-.88 1.1-.16.18-.32.2-.6.06-.28-.15-1.18-.43-2.24-1.38-.83-.74-1.4-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.12.28-.32.42-.48.14-.17.18-.28.28-.47.1-.18.05-.35-.02-.5-.07-.13-.63-1.5-.86-2.06-.23-.55-.46-.47-.63-.48h-.54Z" />
  </svg>
);

export function ItemIcon({ type, color, className = 'h-full w-full' }) {
  const c = color || '#85c223';
  if (type === 'sandwich')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M8 26c0-9 10-14 24-14s24 5 24 14c0 2-2 3-4 3H12c-2 0-4-1-4-3Z" fill="#e9b872" />
        <rect x="8" y="30" width="48" height="5" rx="2.5" fill="#85c223" />
        <rect x="10" y="34" width="44" height="5" rx="2.5" fill={c} />
        <rect x="8" y="39" width="48" height="4" rx="2" fill="#ffd166" />
        <path d="M8 45h48v3c0 3-3 5-6 5H14c-3 0-6-2-6-5v-3Z" fill="#e9b872" />
      </svg>
    );
  if (type === 'plate')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <circle cx="32" cy="34" r="25" fill="#fff" stroke="#dfe6d6" strokeWidth="2" />
        <circle cx="32" cy="34" r="17" fill="#f3f6ee" />
        <ellipse cx="27" cy="33" rx="10" ry="7" fill={c} />
        <ellipse cx="40" cy="38" rx="6" ry="4.5" fill="#f5c542" />
        <circle cx="37" cy="27" r="4" fill="#85c223" />
      </svg>
    );
  if (type === 'bowl')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <circle cx="22" cy="24" r="8" fill="#ff7a45" />
        <circle cx="35" cy="20" r="8" fill="#ffd166" />
        <circle cx="45" cy="27" r="7" fill="#85c223" />
        <circle cx="30" cy="30" r="7" fill={c} />
        <path d="M8 32h48c0 14-10 24-24 24S8 46 8 32Z" fill="#fff" stroke="#dfe6d6" strokeWidth="2" />
      </svg>
    );
  if (type === 'parfait')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M14 10h36v14c0 10-8 17-18 17S14 34 14 24V10Z" fill="rgba(255,255,255,.65)" stroke="#cfd8c4" strokeWidth="2" />
        <path d="M15 22h34v3c-1 9-8 14-17 14s-16-5-17-14v-3Z" fill="#f5c542" />
        <path d="M16 28c3 8 9 11 16 11s13-3 16-11H16Z" fill={c} />
        <path d="M15 12h34v10H15z" fill="#fff" />
        <circle cx="32" cy="8" r="5" fill="#d7263d" />
        <path d="M32 41v13M22 57h20" stroke="#cfd8c4" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  if (type === 'burger' || type === 'chickenburger')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M8 28c0-11 10-18 24-18s24 7 24 18H8Z" fill="#e9b872" />
        <circle cx="22" cy="19" r="1.5" fill="#fff3d6" /><circle cx="32" cy="15" r="1.5" fill="#fff3d6" /><circle cx="42" cy="19" r="1.5" fill="#fff3d6" />
        <path d="M6 31c4 3 6-2 10 0s6-2 10 0 6-2 10 0 6-2 10 0 6-2 8 0v4H6v-4Z" fill="#85c223" />
        <rect x="10" y="34" width="44" height="3" rx="1.5" fill={c} />
        <path d="M9 36h46l-7 6-8-6Z" fill="#ffd166" />
        <rect x="8" y="38" width="48" height="8" rx="4" fill={type === 'burger' ? '#6b3f26' : '#d99a3b'} />
        <path d="M8 48h48v1c0 4-4 7-9 7H17c-5 0-9-3-9-7v-1Z" fill="#e9b872" />
      </svg>
    );
  if (type === 'hotdog')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <g transform="rotate(-18 32 32)">
          <rect x="5" y="28" width="54" height="20" rx="10" fill="#e9b872" />
          <rect x="2" y="22" width="60" height="13" rx="6.5" fill="#c8442d" />
          <path d="M8 28c4-4 6 4 10 0s6 4 10 0 6 4 10 0 6 4 10 0 6 4 8 0" stroke="#ffd166" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <rect x="5" y="35" width="54" height="13" rx="6.5" fill="#f0c88a" />
        </g>
      </svg>
    );
  if (type === 'fries')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <rect x="16" y="8" width="6" height="28" rx="2" fill="#ffd166" transform="rotate(-10 19 22)" />
        <rect x="24" y="6" width="6" height="30" rx="2" fill="#f5c542" />
        <rect x="33" y="8" width="6" height="28" rx="2" fill="#ffd166" transform="rotate(8 36 22)" />
        <rect x="41" y="12" width="6" height="24" rx="2" fill="#f5c542" transform="rotate(16 44 24)" />
        <circle cx="27" cy="26" r="6" fill="#c8442d" /><circle cx="40" cy="30" r="5.5" fill="#a8321f" />
        <path d="M12 32h40l-4 26H16l-4-26Z" fill="#d7263d" />
        <path d="M13 40h38l-.7 5H13.7L13 40Z" fill="#fff" opacity=".9" />
      </svg>
    );
  if (type === 'drumstick')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M30 36 14 52" stroke="#fff3d6" strokeWidth="7" strokeLinecap="round" />
        <circle cx="10" cy="51" r="4.5" fill="#fff3d6" /><circle cx="15" cy="56" r="4.5" fill="#fff3d6" />
        <ellipse cx="40" cy="24" rx="19" ry="16" fill="#c9742d" transform="rotate(38 40 24)" />
        <ellipse cx="36" cy="19" rx="9" ry="5" fill="#e39a45" transform="rotate(38 36 19)" />
      </svg>
    );
  if (type === 'grill')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M22 12c-3 4 3 5 0 9M32 8c-3 4 3 6 0 10M42 12c-3 4 3 5 0 9" stroke="#cfd8c4" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="14" y="26" width="16" height="9" rx="4.5" fill="#c8442d" />
        <rect x="34" y="24" width="16" height="11" rx="5.5" fill="#a8321f" />
        <path d="M6 34h52a26 20 0 0 1-52 0Z" fill="#3a3f36" />
        <path d="M14 42h36M20 49h24" stroke="#ff9f1c" strokeWidth="2.5" strokeLinecap="round" />
        <path d="m20 54-4 7M44 54l4 7" stroke="#3a3f36" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  if (type === 'platter')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <circle cx="32" cy="34" r="25" fill="#fff" stroke="#dfe6d6" strokeWidth="2" />
        <rect x="20" y="20" width="5" height="16" rx="2" fill="#ffd166" transform="rotate(-20 22 28)" />
        <rect x="28" y="18" width="5" height="18" rx="2" fill="#f5c542" />
        <rect x="36" y="20" width="5" height="16" rx="2" fill="#ffd166" transform="rotate(20 38 28)" />
        <circle cx="23" cy="40" r="7" fill="#c8442d" /><circle cx="40" cy="42" r="7" fill="#a8321f" />
        <ellipse cx="32" cy="46" rx="7" ry="4" fill="#e9b872" /><circle cx="32" cy="38" r="3.5" fill={c} />
      </svg>
    );
  if (type === 'corn')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M10 30h44l-4 24a4 4 0 0 1-4 3H18a4 4 0 0 1-4-3l-4-24Z" fill="#fff" stroke="#dfe6d6" strokeWidth="2" />
        <path d="M10 30c2-11 10-16 22-16s20 5 22 16H10Z" fill="#ffd166" />
        <circle cx="20" cy="24" r="2.2" fill="#f5a623" /><circle cx="30" cy="19" r="2.2" fill="#f5a623" /><circle cx="40" cy="23" r="2.2" fill="#f5a623" /><circle cx="46" cy="27" r="2.2" fill="#f5a623" />
        <path d="M14 26c4 5 8-3 12 1s8-3 12 1 8-2 11 1" stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (type === 'salad')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M8 30c0-11 10-17 24-17s24 6 24 17H8Z" fill="#85c223" />
        <ellipse cx="32" cy="22" rx="9" ry="4" fill="#5fa01a" />
        <circle cx="21" cy="25" r="5" fill={c} /><circle cx="43" cy="24" r="4.5" fill="#ffd166" /><circle cx="33" cy="15" r="3.5" fill="#d7263d" />
        <path d="M6 30h52a26 22 0 0 1-52 0Z" fill="#fff" stroke="#dfe6d6" strokeWidth="2" />
      </svg>
    );
  if (type === 'skewer')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M8 56 56 8" stroke="#d9b98a" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="21" cy="43" r="8" fill="#c8442d" /><circle cx="32" cy="32" r="8" fill="#85c223" /><circle cx="43" cy="21" r="8" fill="#e9b872" />
        <circle cx="19" cy="41" r="2.2" fill="#fff" opacity=".35" /><circle cx="30" cy="30" r="2.2" fill="#fff" opacity=".35" />
      </svg>
    );
  if (type === 'kids')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="25" fill="#ffd166" />
        <circle cx="23" cy="27" r="3" fill="#070906" /><circle cx="41" cy="27" r="3" fill="#070906" />
        <circle cx="17" cy="37" r="4" fill="#ff9f7a" opacity=".7" /><circle cx="47" cy="37" r="4" fill="#ff9f7a" opacity=".7" />
        <path d="M21 38c3 8 19 8 22 0" stroke="#070906" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (type === 'can')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <rect x="19" y="8" width="26" height="50" rx="7" fill={c} />
        <rect x="19" y="8" width="26" height="8" rx="4" fill="#cfd8c4" /><rect x="19" y="50" width="26" height="8" rx="4" fill="#cfd8c4" />
        <rect x="19" y="26" width="26" height="14" fill="#fff" opacity=".9" />
        <path d="M26 33h12" stroke={c} strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  if (type === 'extra')
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="25" fill="#85c223" opacity=".2" />
        <circle cx="32" cy="32" r="17" fill="#85c223" />
        <path d="M32 23v18M23 32h18" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    );
  const tall = type === 'shake';
  const top = tall ? 14 : 18;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <clipPath id={`cl-${type}`}><path d={`M16 ${top}h32l-4 40a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4l-4-40Z`} /></clipPath>
      </defs>
      <path d={`M16 ${top}h32l-4 40a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4l-4-40Z`} fill="rgba(255,255,255,.55)" stroke="#cfd8c4" strokeWidth="2" />
      <g clipPath={`url(#cl-${type})`}>
        <rect className="cup-liquid" x="12" y={top + 4} width="40" height={64 - top - 2} fill={c} />
        <rect x="12" y={top + 4} width="40" height="5" fill="rgba(255,255,255,.35)" />
      </g>
      {tall && <path d="M17 14c0-7 6-9 15-9s15 2 15 9H17Z" fill="#fff" stroke="#e5ebde" strokeWidth="1.5" />}
      <path d={tall ? 'M38 8 44 -2' : 'M38 18 46 4'} stroke="#85c223" strokeWidth="5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

const KIND_ICON = { instagram: 'instagram', facebook: 'facebook', tiktok: 'tiktok', youtube: 'youtube', x: 'xnet', web: 'web' };
export const SocialIcon = ({ kind, className = 'h-5 w-5' }) => <Icon name={KIND_ICON[kind] || 'web'} className={className} />;
