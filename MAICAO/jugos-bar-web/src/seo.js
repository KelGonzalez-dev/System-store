import { useEffect } from 'react';
import { useI18n, LANGS } from './i18n';

const NAME = 'Jugos Bar';
const CUISINES = ['Jugos naturales', 'Batidos', 'Sándwiches', 'Platos', 'Comida rápida', 'Frutas y postres'];


const upsert = (selector, make, attrs) => {
  let el = document.head.querySelector(selector);
  if (!el) { el = document.createElement(make); document.head.appendChild(el); }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
};
const meta = (key, val, content, attr = 'name') => upsert(`meta[${attr}="${key}"]`, 'meta', { [attr]: key, content });

const ldBusiness = (origin, sedes, socials, gallery = [], sede = null, L) => {
  const { t, tr, lang } = L;
  const same = (socials || []).filter((s) => s.url).map((s) => s.url);
  const org = { '@type': 'Organization', '@id': `${origin}/#org`, name: NAME, url: `${origin}/`, logo: `${origin}/favicon-512.png`, ...(same.length ? { sameAs: same } : {}) };
  const places = sedes.map((s) => ({
    '@type': 'Restaurant',
    '@id': `${origin}/menu/${s.id}#sede`,
    name: s.name,
    url: `${origin}/menu/${s.id}`,
    image: `${origin}/og-image.png`,
    description: t('seo.ldDesc', { name: s.name, city: s.city }),
    servesCuisine: CUISINES.map(tr),
    priceRange: '$',
    telephone: `+${s.wa}`,
    hasMenu: `${origin}/menu/${s.id}`,
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.name} ${s.address}, ${s.city}, La Guajira, Colombia`)}`,
    address: { '@type': 'PostalAddress', streetAddress: s.address.split(',')[0], addressLocality: s.city, addressRegion: 'La Guajira', addressCountry: 'CO' },
    areaServed: { '@type': 'City', name: s.city },
    parentOrganization: { '@id': `${origin}/#org` },
  }));
  const site = { '@type': 'WebSite', '@id': `${origin}/#site`, url: `${origin}/`, name: NAME, inLanguage: LANGS.find((l) => l.code === lang).tag, publisher: { '@id': `${origin}/#org` } };
  const extra = [];
  if (gallery.length && !sede) {
    extra.push({ '@type': 'ImageGallery', '@id': `${origin}/#galeria`, name: t('seo.gallery'), url: `${origin}/#galeria`, image: gallery.slice(0, 20).map((g) => ({ '@type': 'ImageObject', contentUrl: g.src, thumbnailUrl: g.thumb || g.src, name: g.alt, caption: g.alt })) });
  }
  if (sede) {
    extra.push({ '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('seo.crumbHome'), item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: t('seo.crumbMenu'), item: `${origin}/menu` },
      { '@type': 'ListItem', position: 3, name: sede.name, item: `${origin}/menu/${sede.id}` },
    ] });
  }
  return { '@context': 'https://schema.org', '@graph': [org, site, ...places, ...extra] };
};

/** Actualiza título, descripción, canonical, Open Graph y datos estructurados (JSON-LD) según la página. */
export function useSeo(route, store) {
  const i18n = useI18n();
  const { t, lang } = i18n;
  const { page, sede } = route;
  const ready = store.status === 'ready';
  const sedes = store.sedes;
  const socials = store.socials;

  useEffect(() => {
    const origin = window.location.origin;
    let title = t('seo.homeTitle');
    let desc = t('seo.homeDesc');
    let path = '/';
    let robots = 'index,follow,max-image-preview:large';
    const s = ready && sede ? sedes.find((x) => x.id === sede) : null;

    if (page === 'admin') {
      title = 'Panel | Jugos Bar';
      robots = 'noindex,nofollow';
      path = '/admin';
    } else if (page === 'menu' && s) {
      title = t('seo.sedeTitle', { name: s.name, city: i18n.tr(s.city) });
      desc = t('seo.sedeDesc', { name: s.name, city: i18n.tr(s.city), address: i18n.addr(s.address) });
      path = `/menu/${s.id}`;
    } else if (page === 'menu') {
      title = t('seo.menusTitle');
      desc = t('seo.menusDesc');
      path = '/menu';
    }
    const url = origin + path;
    document.title = title;
    meta('og:locale', null, LANGS.find((l) => l.code === lang).og, 'property');
    meta('description', null, desc);
    meta('robots', null, robots);
    upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
    upsert('link[rel="alternate"][hreflang="es-CO"]', 'link', { rel: 'alternate', hreflang: 'es-CO', href: url });
    meta('og:title', null, title, 'property');
    meta('og:description', null, desc, 'property');
    meta('og:url', null, url, 'property');
    meta('og:image', null, `${origin}/og-image.png`, 'property');
    meta('twitter:title', null, title);
    meta('twitter:description', null, desc);
    meta('twitter:image', null, `${origin}/og-image.png`);

    let ld = document.getElementById('jb-ld');
    if (page !== 'admin' && ready && sedes.length) {
      if (!ld) { ld = document.createElement('script'); ld.id = 'jb-ld'; ld.type = 'application/ld+json'; document.head.appendChild(ld); }
      ld.textContent = JSON.stringify(ldBusiness(origin, sedes, socials, store.gallery || [], page === 'menu' ? s : null, i18n));
    } else if (ld) ld.remove();
  }, [page, sede, ready, sedes, socials, store.gallery, lang]);
}
