import { useEffect, useMemo, useState } from 'react';
import { cop, fmtPhone, mapsLink, menuFor, sized, waLink } from '../data/content';
import { useStore } from '../hooks/useStore';
import { link } from '../router';
import { useCart } from '../hooks/useCart';
import { Icon, ItemIcon, WhatsAppIcon, catIcon, dishKind } from '../components/Icons';
import { useI18n } from '../i18n';

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const last = () => {
  try { return localStorage.getItem('jb:sede'); } catch (e) { return null; }
};

function Picker() {
  const { sedes } = useStore();
  const { t, tr, addr } = useI18n();
  const prev = last();
  return (
    <main className="lt-green min-h-screen bg-s1 pb-24 pt-28 text-fg">
      <div className="container-x">
        <p className="eyebrow fade-up">{t('menu.eyebrow')}</p>
        <h1 className="h-display fade-up mt-5 text-5xl sm:text-7xl lg:text-8xl" style={{ '--d': '80ms' }}>{t('menu.pickA')}<br /><span className="text-acc">{t('menu.pickB')}</span></h1>
        <p className="fade-up mt-5 max-w-md text-fg/60 lt:text-ink/75" style={{ '--d': '160ms' }}>{t('menu.pickP')}</p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5">
          {sedes.map((s, i) => (
            <a key={s.id} {...link(`#/menu/${s.id}`)} className="sede-card sede-pw lt-white pop-in group flex flex-col rounded-[2rem] border border-fg/10 bg-card p-6 text-fg sm:p-8" style={{ '--d': `${220 + i * 90}ms` }}>
              <div className="flex items-start justify-between">
                <span className="sc-n font-display text-6xl font-extrabold leading-none text-transparent sm:text-7xl" style={{ WebkitTextStroke: '2px #85c223' }}>{s.n}</span>
                <div className="flex items-center gap-2">
                  {prev === s.id && <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-ink">{t('menu.last')}</span>}
                  <span className="sc-m rounded-full border border-fg/20 px-3 py-1 text-xs font-bold uppercase tracking-[.2em] text-fg/75">{tr(s.city)}</span>
                </div>
              </div>
              <h2 className="sc-t mt-8 font-display text-4xl font-extrabold uppercase leading-[.95] sm:text-5xl">{s.name}</h2>
              <p className="sc-m mt-3 flex items-start gap-2 text-fg/60"><Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0" />{addr(s.address)}</p>
              <span className="sc-t mt-8 inline-flex items-center gap-2 font-bold uppercase tracking-[.1em]">{t('menu.see')}<span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-ink transition-[transform,background-color,color] duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:bg-ink group-hover:text-brand"><Icon name="arrow" className="h-4 w-4" /></span></span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}

function ItemCard({ it, sede, i, kind }) {
  const cart = useCart();
  const { t, tr } = useI18n();
  const name = tr(it.name);
  const q = cart.sede === sede.id ? cart.qty(it.id) : 0;
  return (
    <article className="mi pop-in group flex gap-4 rounded-3xl border border-fg/10 bg-card p-4 text-fg transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(7,9,6,.35)] sm:p-5" style={{ '--d': `${Math.min(i, 9) * 45}ms` }}>
      {(it.img || kind) && (
        <div className="relative h-24 w-24 shrink-0 self-center overflow-hidden rounded-2xl transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105 sm:h-28 sm:w-28" style={{ background: `${it.c || '#85c223'}22` }}>
          {it.img ? (
            <img src={sized(it.img, 300)} alt={name} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <div className="absolute inset-0 grid place-items-center p-3"><ItemIcon type={kind.type} color={kind.color || it.c} /></div>
          )}
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="font-display text-xl font-extrabold uppercase leading-[1.02] sm:text-2xl">{name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-fg/60">{tr(it.desc)}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <span className="font-display text-2xl font-extrabold tabular-nums text-acc">{cop(it.price)}</span>
          {q === 0 ? (
            <button type="button" onClick={() => cart.add(sede.id, it)} aria-label={t('menu.add', { name })} className="grid h-11 w-11 place-items-center rounded-full bg-fg text-inv transition-[transform,background-color] duration-300 hover:scale-110 hover:bg-brand hover:text-ink lt:bg-brand lt:text-white lt:hover:bg-brand-deep lt:hover:text-white active:scale-90"><Icon name="plus" className="h-5 w-5" stroke={2.4} /></button>
          ) : (
            <div className="flex items-center gap-1.5 rounded-full bg-fg p-1 text-inv lt:bg-brand lt:text-white">
              <button type="button" onClick={() => cart.dec(it.id)} aria-label={t('menu.less')} className="grid h-9 w-9 place-items-center rounded-full hover:bg-inv/15"><Icon name="minus" className="h-4 w-4" stroke={2.4} /></button>
              <span key={q} className="bump w-5 text-center text-sm font-bold tabular-nums">{q}</span>
              <button type="button" onClick={() => cart.add(sede.id, it)} aria-label={t('menu.more')} className="grid h-9 w-9 place-items-center rounded-full bg-brand text-ink hover:brightness-110 lt:bg-white lt:text-brand-deep"><Icon name="plus" className="h-4 w-4" stroke={2.4} /></button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function SedeMenu({ sede }) {
  const cart = useCart();
  const { t, tr, rich, addr } = useI18n();
  const [cat, setCat] = useState('todo');
  const [q, setQ] = useState('');
  const store = useStore();
  const items = useMemo(() => menuFor(store.items, sede.id), [store.items, sede.id]);
  const cats = useMemo(() => store.cats.filter((c) => items.some((i) => i.cat === c.id)), [store.cats, items]);
  const kindOf = (catId) => {
    const from = store.cats.findIndex((x) => /coffee/i.test(x.name));
    const at = store.cats.findIndex((x) => x.id === catId);
    if (from < 0 || at < from) return null;
    const c = store.cats[at];
    return dishKind(c.name, c.icon);
  };

  useEffect(() => {
    try { localStorage.setItem('jb:sede', sede.id); } catch (e) {}
    setCat('todo');
    setQ('');
  }, [sede.id]);

  const list = useMemo(() => {
    const t = norm(q.trim());
    return items.filter((i) => (cat === 'todo' || i.cat === cat) && (!t || norm(`${i.name} ${i.desc} ${tr(i.name)} ${tr(i.desc)}`).includes(t)));
  }, [items, cat, q, tr]);

  const groups = cat === 'todo' && !q ? cats.map((c) => ({ c, list: items.filter((i) => i.cat === c.id) })) : [{ c: null, list }];
  const other = cart.sede && cart.sede !== sede.id ? store.sedeOf(cart.sede) : null;
  let n = 0;

  return (
    <main className="min-h-screen bg-s1 pb-28 text-fg">
      <section className="lt-green relative overflow-hidden bg-s2 pb-12 pt-28 text-fg">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(50% 80% at 85% 20%, rgba(133,194,35,.35), transparent 70%)' }} />
        <div className="container-x relative">
          <a {...link('#/menu')} className="fade-up inline-flex items-center gap-2 rounded-full border border-fg/20 px-4 py-2 text-sm font-bold transition-colors lt:border-white/70 hover:border-brand hover:text-acc"><Icon name="swap" className="h-4 w-4" />{t('menu.change')}</a>
          <h1 className="h-display fade-up mt-6 text-5xl sm:text-7xl lg:text-8xl" style={{ '--d': '80ms' }}>{sede.name}</h1>
          <div className="fade-up mt-5 flex flex-wrap items-center gap-3" style={{ '--d': '160ms' }}>
            <span className="chip"><Icon name="pin" className="h-4 w-4 text-acc" />{addr(sede.address)}</span>
            <a href={mapsLink(sede)} target="_blank" rel="noopener noreferrer" className="chip transition-colors hover:border-brand hover:text-acc">{t('menu.how')}<Icon name="arrow" className="h-4 w-4" /></a>
            <a href={waLink(sede, `Hola ${sede.name}, tengo una pregunta.`)} target="_blank" rel="noopener noreferrer" className="chip transition-colors hover:border-brand hover:text-acc"><WhatsAppIcon className="h-4 w-4 text-acc" />{fmtPhone(sede.wa)}</a>
          </div>
        </div>
      </section>

      <div className="sticky top-[60px] z-30 border-b border-fg/10 bg-s1/95 backdrop-blur">
        <div className="container-x flex flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1" role="group" aria-label={t('menu.cats')}>
            {[{ id: 'todo', name: t('menu.all') }, ...cats].map((c) => {
              const ic = c.id === 'todo' ? 'grid' : catIcon(c.name);
              return (
                <button key={c.id} type="button" onClick={() => setCat(c.id)} aria-pressed={cat === c.id} className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-[background-color,color,transform] duration-300 active:scale-95 ${cat === c.id ? 'bg-brand text-ink' : 'bg-fg/5 text-fg/70 hover:bg-fg/10'}`}>
                  {ic && <Icon name={ic} className="h-4 w-4 shrink-0" />}
                  {c.id === 'todo' ? c.name : tr(c.name)}
                </button>
              );
            })}
          </div>
          <label className="flex items-center gap-2 rounded-full bg-fg/5 px-4 md:w-72">
            <Icon name="search" className="h-4 w-4 text-fg/50" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('menu.search')} aria-label={t('menu.searchAria')} dir="auto" className="w-full bg-transparent py-2.5 text-[16px] placeholder:text-fg/40 focus:outline-none md:text-sm" />
          </label>
        </div>
      </div>

      <div className="container-x pt-8">
        {other && <p className="fade-up mb-6 rounded-2xl bg-brand/15 px-5 py-3 text-sm text-fg/80">{rich('menu.other', { name: other.name })}</p>}
        {list.length === 0 && <p className="py-20 text-center font-display text-3xl font-extrabold uppercase text-fg/40">{t('menu.none')}</p>}
        {groups.map(({ c, list: l }) => (
          <section key={c ? c.id : 'r'} className="mb-12">
            {c && <h2 className="fade-up mb-5 flex items-center gap-3 font-display text-3xl font-extrabold uppercase sm:text-4xl"><span className="h-3 w-3 rounded-full bg-brand" />{tr(c.name)}<span className="text-lg text-fg/35">{l.length}</span></h2>}
            <div key={`${cat}-${q}`} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {l.map((it) => <ItemCard key={it.id} it={it} sede={sede} i={n++} kind={kindOf(it.cat)} />)}
            </div>
          </section>
        ))}
      </div>

      {cart.count > 0 && cart.sede === sede.id && (
        <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
          <button type="button" onClick={() => cart.setOpen(true)} className="pop-in mx-auto flex w-full max-w-xl items-center justify-between rounded-full bg-brand px-6 py-4 text-ink shadow-[0_18px_40px_-10px_rgba(0,0,0,.5)] lt:bg-brand-deep lt:text-white transition-transform hover:scale-[1.02] active:scale-95">
            <span className="flex items-center gap-3 font-bold"><Icon name="bag" className="h-5 w-5" /><span key={cart.pulse} className="bump">{cart.count} {cart.count === 1 ? t('menu.one') : t('menu.many')}</span></span>
            <span className="flex items-center gap-3 font-display text-xl font-extrabold tabular-nums">{cop(cart.total)}<Icon name="arrow" className="h-5 w-5" /></span>
          </button>
        </div>
      )}
    </main>
  );
}

export default function Menu({ sedeId }) {
  const { sedeOf } = useStore();
  const sede = sedeId ? sedeOf(sedeId) : null;
  if (!sede) return <Picker />;
  return <SedeMenu sede={sede} />;
}
