import { createContext, Fragment, useCallback, useContext, useEffect, useMemo, useState, useRef } from 'react';
import es from './es';
import en from './en';
import pt from './pt';
import ar from './ar';
import PHRASES, { ADDRESS_BITS } from './phrases';
import Logo from '../components/Logo';

export const LANGS = [
  { code: 'es', label: 'Español', short: 'ES', dir: 'ltr', og: 'es_CO', tag: 'es-CO' },
  { code: 'en', label: 'English', short: 'EN', dir: 'ltr', og: 'en_US', tag: 'en' },
  { code: 'pt', label: 'Português', short: 'PT', dir: 'ltr', og: 'pt_BR', tag: 'pt' },
  { code: 'ar', label: 'العربية', short: 'AR', dir: 'rtl', og: 'ar_AR', tag: 'ar' },
];
const CODES = LANGS.map((l) => l.code);
const MESSAGES = { es, en, pt, ar };
const KEY = 'jb:lang';

const fold = (s) => String(s).trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const IDX = { en: 1, pt: 2, ar: 3 };
const PH = new Map(PHRASES.map((r) => [fold(r[0]), r]));

const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); } catch (e) { /* ignorar */ } };

const IS_BOT = typeof navigator !== 'undefined' && /bot|crawl|spider|slurp|googlebot|bingbot|lighthouse|pagespeed|headlesschrome|facebookexternalhit|whatsapp|telegram|twitterbot|linkedinbot/i.test(navigator.userAgent || '');

/** 1) ?lang=ar en el enlace  2) idioma elegido antes  3) idioma del teléfono/navegador  4) español */
export function detectLang() {
  try {
    const q = (new URLSearchParams(window.location.search).get('lang') || '').slice(0, 2).toLowerCase();
    if (CODES.includes(q)) { write(q); return q; }
  } catch (e) { /* ignorar */ }
  if (IS_BOT) return 'es'; // Google y otros rastreadores mandan en-US: se les muestra siempre en español
  const saved = read();
  if (CODES.includes(saved)) return saved;
  const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]) || [];
  for (const l of list) {
    const c = String(l || '').slice(0, 2).toLowerCase();
    if (CODES.includes(c)) return c;
  }
  return 'es';
}


const fill = (s, vars) => (vars ? s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m)) : s);

const Ctx = createContext(null);

function ensureArabicFont(code) {
  if (code !== 'ar' || typeof document === 'undefined' || document.getElementById('jb-font-ar')) return;
  const l = document.createElement('link');
  l.id = 'jb-font-ar';
  l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap';
  document.head.appendChild(l);
}

const SWITCH_TXT = { es: 'Cambiando a', en: 'Switching to', pt: 'Mudando para', ar: 'التبديل إلى' };

// Pantalla verde con el logo mientras se cambia de idioma (el texto va en el idioma elegido)
function LangOverlay({ code, phase }) {
  const m = LANGS.find((l) => l.code === code);
  useEffect(() => {
    const h = document.documentElement;
    const prev = h.style.overflow;
    h.style.overflow = 'hidden';
    return () => { h.style.overflow = prev; };
  }, []);
  return (
    <div role="status" aria-live="polite" lang={m.tag} dir={m.dir} className={`ls ${phase === 'out' ? 'ls-out' : 'ls-in'}`}>
      <div className="ls-box">
        <Logo tone="white" className="ls-logo" label="Jugos Bar" />
        <p className="ls-pre">{SWITCH_TXT[code]}</p>
        <p className="ls-name">{m.label}</p>
        <div className="ls-bar"><i /></div>
      </div>
    </div>
  );
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(detectLang);
  const [admin, setAdmin] = useState(false);

  const [sw, setSw] = useState(null); // pantalla de carga al cambiar de idioma
  const timers = useRef([]);
  const langRef = useRef(lang);
  langRef.current = lang;
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const setLang = useCallback((l) => {
    if (!CODES.includes(l) || l === langRef.current || timers.current.length) return;
    const calm = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const HOLD = calm ? 900 : 2200; // el cambio dura entre 2 y 3 segundos
    ensureArabicFont(l);
    setSw({ code: l, phase: 'in' });
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    at(450, () => { write(l); setLangState(l); window.scrollTo(0, window.scrollY); });
    at(HOLD, () => setSw({ code: l, phase: 'out' }));
    at(HOLD + 450, () => { setSw(null); timers.current = []; });
  }, []);

  // Si el usuario no ha elegido idioma a mano, se sigue el idioma del teléfono cuando cambia.
  useEffect(() => {
    const on = () => { if (!read()) setLangState(detectLang()); };
    window.addEventListener('languagechange', on);
    return () => window.removeEventListener('languagechange', on);
  }, []);

  const meta = LANGS.find((l) => l.code === lang);
  // El panel de administración siempre va en español y de izquierda a derecha.
  const docLang = admin ? 'es' : lang;
  const docMeta = LANGS.find((l) => l.code === docLang);

  useEffect(() => {
    const h = document.documentElement;
    h.lang = docMeta.tag;
    h.dir = docMeta.dir;
    h.dataset.lang = docLang;
  }, [docLang, docMeta]);

  // Fuente árabe: solo se descarga cuando alguien usa el idioma árabe.
  useEffect(() => { if (lang === 'ar') ensureArabicFont('ar'); }, [lang]);

  const value = useMemo(() => {
    const dict = MESSAGES[lang] || es;
    const t = (key, vars) => fill(dict[key] ?? es[key] ?? key, vars);
    // Texto con **negrita** y saltos de línea \n -> nodos de React.
    const rich = (key, vars, boldClass = '') =>
      t(key, vars).split('**').map((p, i) => (i % 2 ? <b key={i} className={boldClass}>{p}</b> : <Fragment key={i}>{p}</Fragment>));
    const lines = (key, vars) =>
      t(key, vars).split('\n').map((p, i) => <Fragment key={i}>{i > 0 && <br />}{p}</Fragment>);
    // Traduce texto que viene de la base de datos; si no hay traducción, devuelve el original.
    const tr = (text) => {
      if (!text || lang === 'es') return text;
      const row = PH.get(fold(text));
      return row ? row[IDX[lang]] : text;
    };
    const addr = (text) => {
      if (!text || lang === 'es') return text;
      let out = text;
      for (const r of ADDRESS_BITS) if (out.includes(r[0])) out = out.split(r[0]).join(r[IDX[lang]]);
      return out;
    };
    return { lang, dir: meta.dir, rtl: meta.dir === 'rtl', setLang, setAdmin, t, rich, lines, tr, addr, langs: LANGS };
  }, [lang, meta, setLang]);

  return <Ctx.Provider value={value}>{children}
      {sw && <LangOverlay code={sw.code} phase={sw.phase} />}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);

/** El panel (/admin) se queda en español y LTR aunque el visitante use otro idioma. */
export function useAdminScope(admin) {
  const { setAdmin } = useContext(Ctx);
  useEffect(() => { setAdmin(!!admin); }, [admin, setAdmin]);
}
