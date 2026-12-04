import { useRef, useState } from 'react';
import { useStore } from '../hooks/useStore';
import useDragScroll from '../hooks/useDragScroll';
import Reveal from '../components/Reveal';
import { Icon } from '../components/Icons';
import { useI18n } from '../i18n';

const Star = ({ on, delay = 0, className = 'h-5 w-5', off = 'text-fg/15' }) => (
  <svg viewBox="0 0 24 24" className={`${className} ${on ? 'text-brand' : off}`} style={{ animationDelay: `${delay}ms` }} fill="currentColor" aria-hidden="true">
    <path d="m12 2.8 2.8 5.9 6.4.9-4.7 4.4 1.2 6.4L12 17.3 6.3 20.4l1.2-6.4L2.8 9.6l6.4-.9L12 2.8Z" />
  </svg>
);

const Stars = ({ n, className }) => {
  const { t } = useI18n();
  return (
  <span className="inline-flex gap-0.5" role="img" aria-label={t('rev.stars', { n })}>
    {[1, 2, 3, 4, 5].map((i) => <Star key={i} on={i <= n} delay={i * 70} className={className} />)}
  </span>
  );
};

const field = 'w-full rounded-xl border-2 border-transparent bg-white px-4 py-3 text-[16px] text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none';

function ReviewForm({ onSent }) {
  const { submitReview, sedes } = useStore();
  const { t, lines } = useI18n();
  const [name, setName] = useState('');
  const [sede, setSede] = useState(sedes[0].id);
  const [stars, setStars] = useState(5);
  const [text, setText] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(null);
  const [busy, setBusy] = useState(false);
  const [hp, setHp] = useState('');

  const send = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (!text.trim()) return setErr(t('rev.needText'));
    const who = name.trim() || t('rev.client');
    setBusy(true);
    let estado;
    try {
      estado = await submitReview({ n: who, sede, stars, t: text.trim(), web: hp });
    } catch (ex) {
      setBusy(false);
      return setErr(ex.message || t('rev.fail'));
    }
    setBusy(false);
    setDone({ who, estado });
    setErr('');
    setName('');
    setText('');
    setStars(5);
    onSent();
  };

  if (done)
    return (
      <div className="pop-in flex min-h-[22rem] flex-col items-center justify-center rounded-[2rem] bg-brand p-8 text-center text-ink shadow-[0_30px_60px_-30px_rgba(61,130,0,.6)]">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-ink text-brand"><Icon name="check" className="h-8 w-8" stroke={2.4} /></span>
        <p className="mt-5 font-display text-4xl font-extrabold uppercase leading-none">{t('rev.thanks', { who: done.who })}</p>
        <p className="mt-3 max-w-xs text-ink/75">{done.estado === 'publicada' ? t('rev.donePub') : t('rev.donePend')}</p>
        <button type="button" onClick={() => setDone(null)} className="btn btn-dark mt-6">{t('rev.another')}</button>
      </div>
    );

  return (
    <form onSubmit={send} className="rounded-[2rem] bg-brand p-6 text-ink shadow-[0_30px_60px_-30px_rgba(61,130,0,.6)] sm:p-8">
      <h3 className="font-display text-3xl font-extrabold uppercase leading-none sm:text-4xl">{lines('rev.formTitle')}</h3>
      <div className="mt-6 space-y-3 text-ink">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t('rev.name')} autoComplete="name" dir="auto" className={field} />
        <input value={hp} onChange={(e) => setHp(e.target.value)} name="web" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
        <select value={sede} onChange={(e) => setSede(e.target.value)} aria-label={t('rev.sede')} className={field}>
          {sedes.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <div className="flex items-center justify-between rounded-xl bg-white px-4 py-2.5">
          <span className="text-sm font-bold text-ink/60">{t('rev.rating')}</span>
          <span className="flex gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <button key={i} type="button" onClick={() => setStars(i)} aria-label={t('rev.starsN', { n: i })} aria-pressed={stars === i} className="transition-transform duration-200 hover:scale-125 active:scale-90">
                <Star on={i <= stars} className="h-7 w-7" off="text-ink/20" />
              </button>
            ))}
          </span>
        </div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} placeholder={t('rev.placeholder')} dir="auto" className={`${field} resize-none`} />
      </div>
      {err && <p className="shake mt-3 rounded-xl bg-ink/10 px-4 py-2.5 text-sm font-bold" role="alert">{err}</p>}
      <button type="submit" disabled={busy} className="btn btn-dark mt-5 w-full py-4 disabled:opacity-60"><Icon name="check" className="h-5 w-5" />{busy ? t('rev.sending') : t('rev.send')}</button>
    </form>
  );
}

export default function Resenas() {
  const { reviews } = useStore();
  const { t, rtl, lines } = useI18n();
  const pub = reviews.filter((r) => r.status === 'publicada');
  const rating = pub.length ? Math.round((pub.reduce((a, r) => a + r.stars, 0) / pub.length) * 10) / 10 : 0;
  const track = useRef(null);
  useDragScroll(track, [pub.length]);
  const toStart = () => track.current && track.current.scrollTo({ left: 0, behavior: 'smooth' });
  const move = (d) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: (rtl ? -d : d) * Math.min(420, el.clientWidth * 0.85), behavior: 'smooth' });
  };

  return (
    <section id="resenas" className="relative overflow-hidden bg-s2 py-20 text-fg sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <p className="eyebrow">{t('rev.eyebrow')}</p>
            <h2 className="h-display mt-5 text-5xl sm:text-7xl lg:text-8xl">{lines('rev.h2')}</h2>
          </Reveal>
          {pub.length > 0 && (
            <Reveal delay={150} className="flex items-center gap-5">
              <span className="font-display text-7xl font-extrabold leading-none text-acc sm:text-8xl">{String(rating).replace('.', ',')}</span>
              <span>
                <Stars n={Math.round(rating)} className="h-6 w-6" />
                <span className="mt-1 block text-sm font-bold text-fg/60">{t('rev.count', { n: pub.length })}</span>
              </span>
            </Reveal>
          )}
        </div>
      </div>

      <div className="relative mt-12">
        <div ref={track} className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:gap-5 sm:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {pub.map((r, i) => (
            <Reveal key={r.id} delay={Math.min(i, 5) * 70} v="rise" className="w-[82vw] shrink-0 snap-center sm:w-[24rem]">
              <article className="group relative flex h-full flex-col rounded-[2rem] border border-fg/10 bg-card p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,.45)]">
                <span className="absolute end-6 top-3 font-display text-8xl font-extrabold leading-none text-brand/25 transition-colors duration-500 group-hover:text-brand" aria-hidden="true">”</span>
                <Stars n={r.stars} />
                <p dir="auto" className="mt-5 flex-1 text-[17px] leading-relaxed text-fg/80">{r.t}</p>
                {r.reply && (
                  <div className="mt-4 rounded-2xl bg-brand/15 p-4 text-sm">
                    <p className="mb-1 text-xs font-bold uppercase tracking-[.16em] text-acc">{t('rev.reply')}</p>
                    <p dir="auto" className="text-fg/80">{r.reply}</p>
                  </div>
                )}
                <footer className="mt-6 flex items-center gap-3 border-t border-fg/10 pt-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-brand font-display text-lg font-extrabold text-ink">{r.n[0]}</span>
                  <span className="min-w-0">
                    <span dir="auto" className="block font-bold">{r.n}</span>
                    <span className="block truncate text-sm text-fg/55">{r.sede}</span>
                  </span>
                </footer>
              </article>
            </Reveal>
          ))}
          {pub.length === 0 && <p className="py-10 text-fg/50">{t('rev.empty')}</p>}
          <div className="w-1 shrink-0" />
        </div>

        <div className="container-x mt-2 hidden justify-end gap-3 sm:flex">
          <button type="button" onClick={() => move(-1)} aria-label={t('rev.prev')} className="grid h-12 w-12 place-items-center rounded-full border-2 border-fg/20 transition-colors hover:border-brand hover:bg-brand hover:text-ink"><Icon name="arrowLeft" /></button>
          <button type="button" onClick={() => move(1)} aria-label={t('rev.next')} className="grid h-12 w-12 place-items-center rounded-full bg-brand text-ink transition-transform hover:scale-105 active:scale-95"><Icon name="arrow" /></button>
        </div>
      </div>

      <div className="container-x mt-12 grid items-center gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-6" v="left">
          <p className="font-display text-4xl font-extrabold uppercase leading-[.95] sm:text-5xl">{t('rev.askA')}<br /><span className="text-acc">{t('rev.askB')}</span></p>
          <p className="mt-4 max-w-md text-fg/65">{t('rev.askP')}</p>
        </Reveal>
        <Reveal className="lg:col-span-6" v="right"><ReviewForm onSent={toStart} /></Reveal>
      </div>
    </section>
  );
}
