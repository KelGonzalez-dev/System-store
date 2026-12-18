import { useEffect, useState } from 'react';
import { cop, fmtPhone, waLink } from '../data/content';
import { post } from '../api';
import { useStore } from '../hooks/useStore';
import { useCart } from '../hooks/useCart';
import { Icon, WhatsAppIcon } from './Icons';
import { useI18n } from '../i18n';

const field = 'w-full rounded-xl border-2 border-transparent bg-fg/5 px-4 py-3 text-[16px] text-fg placeholder:text-fg/40 focus:border-brand focus:outline-none';

export default function CartDrawer() {
  const cart = useCart();
  const { t, tr, rich } = useI18n();
  const [name, setName] = useState('');
  const [addr, setAddr] = useState('');
  const [pago, setPago] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const { sedeOf } = useStore();
  const sede = sedeOf(cart.sede);
  const open = cart.open;

  useEffect(() => {
    if (!open) return;
    const key = (e) => e.key === 'Escape' && cart.setOpen(false);
    window.addEventListener('keydown', key);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', key);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (open && cart.count === 0) cart.setOpen(false);
  }, [cart.count, open]);

  const send = async () => {
    if (!sede || busy) return;
    if (!pago) { setErr(t('cart.payPick')); return; }
    setErr('');
    setBusy(true);
    // Se abre la pestaña de inmediato (gesto del usuario) para que el navegador no bloquee el popup.
    const win = window.open('', '_blank');
    try {
      const d = await post('/pedidos', {
        sede: cart.sede,
        items: cart.list.map((l) => ({ id: l.item.id, qty: l.qty })),
        nombre: name.trim(), direccion: addr.trim(), pago, web: '',
      });
      const url = d.wa_url || waLink(sede, 'Hola, quiero hacer un pedido');
      if (win) { win.opener = null; win.location.href = url; } else window.location.href = url;
      cart.clear();
      setPago('');
      cart.setOpen(false);
    } catch (e) {
      if (win) win.close();
      if (e.status === 409 && e.data && e.data.no_disponibles) setErr(t('cart.unavailable'));
      else setErr(e.message || t('cart.fail'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`fixed inset-0 z-[80] ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div onClick={() => cart.setOpen(false)} className={`drawer-bg absolute inset-0 bg-ink/50 ${open ? 'opacity-100' : 'opacity-0'}`} />
      <aside role="dialog" aria-label={t('cart.title')} className={`drawer absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-s1 text-fg shadow-2xl ${open ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'}`}>
        <div className="lt-green flex items-center justify-between border-b border-fg/10 bg-s2 px-5 py-4">
          <div>
            <p className="font-display text-3xl font-extrabold uppercase">{t('cart.title')}</p>
            {sede && <p className="text-sm font-bold text-acc">{sede.name}</p>}
          </div>
          <button type="button" onClick={() => cart.setOpen(false)} aria-label={t('cart.close')} className="grid h-11 w-11 place-items-center rounded-full border border-fg/20 lt:border-white/60 hover:border-brand hover:text-acc"><Icon name="close" /></button>
        </div>

        {sede && (
          <div className="mx-5 mt-4 flex items-center gap-3 rounded-2xl bg-brand/10 px-4 py-3 text-sm">
            <WhatsAppIcon className="h-6 w-6 shrink-0 text-acc" />
            <p className="min-w-0 flex-1 text-fg/80">{rich('cart.sentTo', { phone: fmtPhone(sede.wa) }, 'text-fg')}{sede.tel && <> · {t('cart.call')} <a href={`tel:${sede.tel.replace(/\D/g, '')}`} className="font-bold text-acc underline underline-offset-2">{sede.tel}</a></>}</p>
          </div>
        )}

        <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
          {cart.list.map((l) => (
            <li key={l.item.id} className="flex items-center gap-3 rounded-2xl bg-fg/5 p-3">
              <span className="h-10 w-1.5 shrink-0 rounded-full" style={{ background: l.item.c }} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{tr(l.item.name)}</p>
                <p className="text-sm text-fg/60">{cop(l.item.price)}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => cart.dec(l.item.id)} aria-label={t('menu.less')} className="grid h-8 w-8 place-items-center rounded-full border-2 border-fg/20 text-fg hover:bg-fg/10"><Icon name="minus" className="h-4 w-4" /></button>
                <span className="w-6 text-center font-bold tabular-nums">{l.qty}</span>
                <button type="button" onClick={() => cart.add(cart.sede, l.item)} aria-label={t('menu.more')} className="grid h-8 w-8 place-items-center rounded-full bg-brand text-ink hover:brightness-110"><Icon name="plus" className="h-4 w-4" /></button>
              </div>
            </li>
          ))}
        </ul>

        <div className="space-y-3 border-t border-fg/10 px-5 py-5">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t('cart.name')} autoComplete="name" dir="auto" className={field} />
          <input value={addr} onChange={(e) => setAddr(e.target.value)} placeholder={t('cart.addr')} autoComplete="street-address" dir="auto" className={field} />
          <fieldset>
            <legend className="mb-2 text-sm font-bold uppercase tracking-widest text-fg/50">{t('cart.pay')}</legend>
            <div className="grid grid-cols-2 gap-2">
              {[['efectivo', 'cart.cash', 'M3 7h18v10H3zM12 9.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM6 10v.01M18 14v.01'], ['transferencia', 'cart.transfer', 'M4 9l8-5 8 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18']].map(([v, k, d]) => (
                <button key={v} type="button" onClick={() => { setPago(v); setErr(''); }} aria-pressed={pago === v} className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-3 text-sm font-bold transition-colors ${pago === v ? 'border-brand bg-brand text-ink' : 'border-fg/15 bg-fg/5 text-fg hover:border-brand/60'}`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>{t(k)}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="flex items-end justify-between pt-1">
            <span className="text-sm font-bold uppercase tracking-widest text-fg/50">{t('cart.total')}</span>
            <span className="font-display text-4xl font-extrabold tabular-nums text-acc">{cop(cart.total)}</span>
          </div>
          {err && <p className="rounded-xl bg-fg/10 px-4 py-2.5 text-sm font-bold" role="alert">{err}</p>}
          <button type="button" onClick={send} disabled={busy} className="btn btn-green w-full py-4 disabled:opacity-60"><WhatsAppIcon className="h-5 w-5" />{busy ? t('cart.sending') : t('cart.send')}</button>
          <button type="button" onClick={cart.clear} className="w-full text-center text-sm text-fg/50 transition-colors hover:text-fg">{t('cart.clear')}</button>
        </div>
      </aside>
    </div>
  );
}
