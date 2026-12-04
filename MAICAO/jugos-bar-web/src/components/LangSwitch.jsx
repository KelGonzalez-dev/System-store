import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { Icon } from './Icons';

/** Selector de idioma: botón con el código del idioma y una lista (es, en, pt, ar). */
export default function LangSwitch({ onGreen = false, up = false, className = '' }) {
  const { lang, setLang, langs, t } = useI18n();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const cur = langs.find((l) => l.code === lang);

  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', key); };
  }, [open]);

  return (
    <div ref={box} className={`relative ${className}`}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-haspopup="listbox" aria-expanded={open} aria-label={t('lang.label')}
        className={`inline-flex h-11 items-center gap-1.5 rounded-full border border-fg/20 px-3 text-fg transition-[transform,border-color,color] duration-300 hover:border-brand hover:text-acc active:scale-95 ${onGreen ? 'lt:border-white/60' : ''}`}>
        <Icon name="web" className="h-5 w-5" />
        <span className="text-[13px] font-bold">{cur.short}</span>
      </button>
      {open && (
        <ul role="listbox" aria-label={t('lang.label')}
          className={`absolute end-0 z-[90] w-44 overflow-hidden rounded-2xl border border-fg/10 bg-s1 p-1.5 text-fg shadow-[0_20px_50px_-12px_rgba(0,0,0,.45)] ${up ? 'bottom-full mb-2' : 'top-full mt-2'}`}>
          {langs.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === lang}>
              <button type="button" lang={l.code} dir={l.dir} onClick={() => { setLang(l.code); setOpen(false); }}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-start text-[15px] font-bold transition-colors ${l.code === lang ? 'bg-brand text-ink' : 'hover:bg-fg/10'}`}>
                <span>{l.label}</span>
                {l.code === lang && <Icon name="check" className="h-4 w-4" stroke={2.4} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
