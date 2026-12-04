import { NAV, fmtPhone, waLink } from '../data/content';
import { useStore } from '../hooks/useStore';
import { go, link } from '../router';
import Logo from './Logo';
import { SocialIcon, WhatsAppIcon } from './Icons';
import { useI18n } from '../i18n';

export default function Footer() {
  const { sedes, socials } = useStore();
  const { t } = useI18n();
  const nets = socials.filter((s) => s.on);
  return (
    <footer className="lt-green bg-s1 text-fg">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo className="h-20 w-auto text-fg" />
          <p className="mt-6 max-w-xs text-fg/60 lt:text-fg/90">{t('footer.tagline')}</p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
            {nets.map((n) => (
              <li key={n.id}><a href={n.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 font-bold text-fg transition-colors hover:text-acc"><SocialIcon kind={n.kind} className="h-6 w-6" />{n.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow">{t('footer.nav')}</p>
          <ul className="mt-5 space-y-3">
            {NAV.map(([id]) => (
              <li key={id}><a {...link(`#${id}`)} className="font-bold text-fg/75 transition-colors hover:text-acc lt:text-fg">{t(`nav.${id}`)}</a></li>
            ))}
            <li><a {...link('#/menu')} className="font-bold text-fg/75 transition-colors hover:text-acc lt:text-fg">{t('footer.menu')}</a></li>
          </ul>
        </div>

        <div className="md:col-span-5">
          <p className="eyebrow">{t('footer.write')}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {sedes.map((s) => (
              <li key={s.id}>
                <a href={waLink(s, `Hola ${s.name}, quiero hacer un pedido.`)} target="_blank" rel="noopener noreferrer" className="group block rounded-2xl border border-fg/10 p-4 transition-[background-color,color,border-color,transform] duration-300 hover:border-brand hover:bg-brand/10 lt:border-2 lt:border-white/40 lt:hover:-translate-y-0.5 lt:hover:border-white lt:hover:bg-white lt:hover:text-brand-deep">
                  <span className="block font-display text-lg font-extrabold uppercase leading-tight">{s.name}</span>
                  <span className="mt-1 flex items-center gap-2 text-sm text-fg/60 group-hover:text-acc lt:text-fg/90 lt:group-hover:text-brand-deep"><WhatsAppIcon className="h-4 w-4" />{fmtPhone(s.wa)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-fg/10 py-5 text-center text-xs text-fg/40 lt:border-white/30 lt:text-fg/80">© {new Date().getFullYear()} Jugos Bar. {t('footer.rights')}</div>
      <div className="flex justify-center pb-2">
        <button type="button" onClick={() => go('#/admin')} aria-label={t('footer.admin')} className="group grid h-9 w-9 place-items-center">
          <span className="h-1.5 w-1.5 rounded-full bg-fg/10 transition-[transform,background-color] duration-500 group-hover:scale-150 group-hover:bg-fg/50 lt:bg-white/25" />
        </button>
      </div>
    </footer>
  );
}
