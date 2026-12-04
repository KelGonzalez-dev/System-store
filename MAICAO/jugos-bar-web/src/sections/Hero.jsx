import { useEffect, useState } from 'react';
import { cop, minPrice } from '../data/content';
import { useStore } from '../hooks/useStore';
import { link } from '../router';
import Photo from '../components/Photo';
import { Icon } from '../components/Icons';
import { useI18n } from '../i18n';

const Item = ({ d, className = '', children }) => (
  <div className={`hero-item ${className}`} style={{ '--d': `${d}ms` }}>{children}</div>
);

function Slice({ className = '', c1 = '#ff9f1c', c2 = '#ffd27a' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill={c1} />
      <circle cx="50" cy="50" r="42" fill={c2} />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d="M50 50 L50 12" stroke={c1} strokeWidth="3" strokeLinecap="round" transform={`rotate(${i * 45} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="5" fill={c1} />
    </svg>
  );
}

export default function Hero() {
  const { items, sedes } = useStore();
  const { t, tr, rich } = useI18n();
  const FEATURED = items.filter((x) => x.featured && x.img);
  const [n, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const i = FEATURED.length ? n % FEATURED.length : 0;
  const cur = FEATURED[i];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      if (!document.hidden) setI((v) => v + 1);
    }, 3600);
    return () => clearInterval(t);
  }, [paused, FEATURED.length]);

  return (
    <section id="inicio" className="lt-green relative isolate overflow-hidden bg-s1">
      <div className="hero-glow absolute inset-0 -z-10" />

      <div className="container-x grid min-h-[100svh] items-center gap-10 pb-16 pt-28 lg:grid-cols-12 lg:gap-6 lg:pb-20">
        <div className="lg:col-span-7" data-fade>
          <Item d={150}>
            <span className="chip"><Icon name="pin" className="h-4 w-4 text-acc" />{t('hero.chip')}</span>
          </Item>
          <Item d={300}>
            <h1 className="hero-omnes mt-6 text-[clamp(3.2rem,16.5vw,5rem)] sm:text-[clamp(3.6rem,9vw,6.6rem)] lg:text-[clamp(3.6rem,7.4vw,7rem)]">
              <span className="sr-only">{t('hero.sr')} </span>
              <span className="block">{rich('hero.l1')}</span>
              <span className="block">{rich('hero.l2')}</span>
              <span className="relative block">
                {rich('hero.l3', null, 'text-acc')}
                <svg viewBox="0 0 300 24" className="scribble absolute -bottom-1 start-0 h-[.16em] w-[88%]" fill="none" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" d="M4 16C60 4 120 22 180 10S260 6 296 12" style={{ stroke: 'rgb(var(--fg))' }} strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
          </Item>
          <Item d={520}>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-fg/75 lt:text-ink/80">{rich('hero.p', null, 'text-fg lt:text-ink')}</p>
          </Item>
          <Item d={700} className="mt-8 flex flex-wrap gap-4">
            <a {...link('#/menu')} className="btn btn-green px-8 py-4 text-[15px]">{t('hero.order')}<Icon name="arrow" className="h-4 w-4" /></a>
            {FEATURED.length > 0 && <a {...link('#favoritos')} className="btn btn-line">{t('hero.favs')}</a>}
          </Item>
          <Item d={860} className="mt-9">
            <p className="text-xs font-bold uppercase tracking-[.22em] text-fg/50 lt:text-ink/70">{t('hero.yourSede')}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {sedes.map((s) => (
                <a key={s.id} {...link(`#/menu/${s.id}`)} className="qchip group inline-flex items-center gap-2 rounded-full border border-fg/15 bg-fg/5 px-4 py-2.5 text-sm font-bold transition-[background-color,color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-ink">
                  <span className="h-2 w-2 rounded-full bg-brand transition-colors group-hover:bg-ink lt:group-hover:bg-white" />{s.name}
                </a>
              ))}
            </div>
          </Item>
          <Item d={1020} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-fg/10 pt-6 lt:border-white/35">
            <div className="flex items-center gap-3">
              <span className="font-display text-4xl font-extrabold text-acc">{t('hero.followersNum')}</span>
              <span className="text-xs font-bold uppercase leading-tight tracking-[.16em] text-fg/55 lt:text-ink/70">{t('hero.followersA')}<br />{t('hero.followersB')}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-display text-4xl font-extrabold text-acc">{t('hero.sedesNum')}</span>
              <span className="text-xs font-bold uppercase leading-tight tracking-[.16em] text-fg/55 lt:text-ink/70">{t('hero.sedesA')}<br />{t('hero.sedesB')}</span>
            </div>
          </Item>
        </div>

        <div className="lg:col-span-5" data-par="0.09">
          <div className="relative mx-auto aspect-[4/5] w-[min(86vw,28rem)] lg:w-full" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
            <div className="hero-pop absolute inset-0 rotate-3 rounded-t-[999px] rounded-b-[2.5rem] border-2 border-brand/70 lt:border-white/80" style={{ '--d': '350ms' }} />
            <div className="hero-pop absolute inset-0 overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] bg-leaf" style={{ '--d': '450ms' }}>
              {FEATURED.length === 0 && <Photo k="straw" w={900} eager alt={t('hero.altJuice')} className="h-full w-full" />}
              {FEATURED.map((f, k) => (
                <div key={f.id} className={`absolute inset-0 transition-[opacity,transform] duration-[1100ms] ease-out ${k === i ? 'scale-100 opacity-100' : 'scale-110 opacity-0'}`}>
                  <Photo src={f.img} w={900} eager={k < 2} alt={tr(f.name)} className="h-full w-full" />
                </div>
              ))}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(7,9,6,.55), transparent 50%)' }} />
            </div>

            {cur && (
            <div className="hero-pop absolute -start-[6%] bottom-[13%] w-[78%] max-w-[18rem]" style={{ '--d': '900ms' }}>
              <a key={cur.id} {...link('#/menu')} className="pop-in animate-floaty2 flex items-center gap-3 rounded-2xl bg-white p-3 pr-4 text-ink shadow-[0_20px_40px_-12px_rgba(0,0,0,.45)]">
                <span className="h-12 w-2 shrink-0 rounded-full" style={{ background: cur.c }} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-lg font-extrabold uppercase leading-none">{tr(cur.name)}</span>
                  <span className="mt-1 block font-display text-xl font-extrabold text-brand-deep">{cop(minPrice(cur))}</span>
                </span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-white"><Icon name="plus" className="h-5 w-5" stroke={2.4} /></span>
              </a>
            </div>
            )}

            <div className="absolute inset-x-0 -bottom-7 flex justify-center gap-2">
              {FEATURED.map((f, k) => (
                <button key={f.id} type="button" onClick={() => setI(k)} aria-label={t('hero.see', { name: tr(f.name) })} className={`h-2 rounded-full transition-[width,background-color] duration-500 ${k === i ? 'w-8 bg-brand lt:bg-white' : 'w-2 bg-fg/30 hover:bg-fg/60'}`} />
              ))}
            </div>

            <div className="hero-pop absolute -end-[4%] top-[8%] w-[27%]" style={{ '--d': '1000ms' }}>
              <div className="animate-floaty aspect-square overflow-hidden rounded-full border-4 border-s1 shadow-[0_0_0_3px_rgb(var(--fg))]">
                <Photo k="straw" w={320} eager alt={t('hero.altStraw')} className="h-full w-full" />
              </div>
            </div>

            <div className="hero-pop absolute -end-[3%] bottom-[24%] w-[26%]" style={{ '--d': '1150ms' }}>
              <div className="animate-spin-slow relative aspect-square rounded-full bg-brand text-ink lt:bg-white lt:text-brand-deep">
                <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <defs><path id="circ" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
                  <text fontSize="11" fontWeight="800" fill="currentColor" fontFamily="DM Sans, sans-serif">
                    <textPath href="#circ" textLength="272" lengthAdjust="spacing">100% NATURAL · MAICAO · URIBIA ·</textPath>
                  </text>
                </svg>
              </div>
            </div>

            <Slice className="animate-spin-slow absolute -start-[6%] top-[2%] hidden w-[16%] sm:block" />
            <Slice className="animate-floaty2 absolute end-[34%] -top-[5%] hidden w-[10%] sm:block" c1="#ffffff" c2="#e9f6d6" />
          </div>
        </div>
      </div>
    </section>
  );
}
