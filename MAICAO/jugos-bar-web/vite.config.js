import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const SEDES_DEFAULT = ['boscan', 'bancos', 'droguerias', 'uribia'];
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function loadApi(api) {
  try {
    const r = await fetch(`${api}/sitio`, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error(r.status);
    return await r.json();
  } catch (e) {
    console.warn(`\n\x1b[33m⚠  No se pudo leer ${api}/sitio durante el build (${e.message}). El sitemap se genera sin fotos; vuelve a compilar cuando la API responda.\x1b[0m\n`);
    return null;
  }
}

// Genera al compilar: robots.txt, sitemap.xml (con fotos), site.webmanifest y llms.txt
function seoFiles(site, api) {
  const today = new Date().toISOString().slice(0, 10);
  return {
    name: 'jb-seo-files',
    async generateBundle() {
      if (!site || site.includes('TU-DOMINIO')) {
        console.warn('\n\x1b[33m⚠  VITE_SITE_URL no está configurado: pon tu dominio real en .env.production (ej. https://jugosbar.com) antes de publicar.\x1b[0m\n');
      }
      const d = await loadApi(api);
      const sedes = d?.sedes?.length ? d.sedes : SEDES_DEFAULT.map((id) => ({ id }));
      const gallery = d?.galeria || [];

      // ---------- robots.txt
      const bots = ['Googlebot', 'Googlebot-Image', 'Googlebot-News', 'Bingbot', 'Slurp', 'DuckDuckBot', 'Baiduspider', 'YandexBot', 'facebookexternalhit', 'Twitterbot', 'WhatsApp', 'LinkedInBot'];
      const rules = 'Allow: /\nDisallow: /admin\nDisallow: /admin/\nDisallow: /*?*utm_\n';
      const robots = [
        '# robots.txt de Jugos Bar: sitio publico indexable; el panel de administracion no.',
        `# Generado: ${today}`,
        '',
        'User-agent: *',
        rules.trim(),
        '',
        ...bots.flatMap((b) => [`User-agent: ${b}`, rules.trim(), '']),
        `Sitemap: ${site}/sitemap.xml`,
        '',
      ].join('\n');
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });

      // ---------- sitemap.xml (con hreflang y fotos)
      const alt = (u) => `<xhtml:link rel="alternate" hreflang="es-CO" href="${u}"/><xhtml:link rel="alternate" hreflang="es" href="${u}"/><xhtml:link rel="alternate" hreflang="x-default" href="${u}"/>`;
      const img = (src, title, caption) => (src ? `<image:image><image:loc>${esc(src)}</image:loc>${title ? `<image:title>${esc(title)}</image:title>` : ''}${caption ? `<image:caption>${esc(caption)}</image:caption>` : ''}</image:image>` : '');
      const entry = (path, pr, freq, images = '') => {
        const u = `${site}${path}`;
        return `  <url><loc>${u}</loc><lastmod>${today}</lastmod><changefreq>${freq}</changefreq><priority>${pr}</priority>${alt(u)}${images}</url>`;
      };
      const homeImgs = gallery.slice(0, 100).map((g) => img(g.src, g.alt, `${g.alt} — Jugos Bar, Maicao y Uribia`)).join('');
      const sedeUrls = sedes.map((s) => {
        const items = (d?.menu?.[s.id] || []).filter((i) => i.img && /^https?:/.test(i.img)).slice(0, 50);
        return entry(`/menu/${s.id}`, '0.8', 'weekly', items.map((i) => img(i.img, i.name, `${i.name} — ${s.name || 'Jugos Bar'}`)).join(''));
      });
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[
        entry('/', '1.0', 'daily', homeImgs),
        entry('/menu', '0.9', 'weekly'),
        ...sedeUrls,
      ].join('\n')}\n</urlset>\n`;
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });

      // ---------- manifest (instalable en el celular, mejora la experiencia móvil que Google mide)
      this.emitFile({
        type: 'asset', fileName: 'site.webmanifest',
        source: JSON.stringify({
          name: 'Jugos Bar', short_name: 'Jugos Bar', description: 'Jugos naturales, batidos, sándwiches y platos en Maicao y Uribia. Pide por WhatsApp.',
          lang: 'es-CO', start_url: '/', scope: '/', display: 'standalone', background_color: '#0a0f05', theme_color: '#85c223', categories: ['food', 'shopping'],
          icons: [{ src: '/favicon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: '/favicon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }],
        }, null, 2),
      });

      // ---------- llms.txt (resumen del negocio para buscadores con IA)
      const lines = sedes.map((s) => `- ${s.name || s.id}${s.address ? `: ${s.address}` : ''}${s.city && !(s.address || '').includes(s.city) ? `, ${s.city}, La Guajira` : ''}${s.wa ? ` — WhatsApp +${s.wa}` : ''} — ${site}/menu/${s.id}`);
      this.emitFile({
        type: 'asset', fileName: 'llms.txt',
        source: `# Jugos Bar\n\n> Jugos naturales, batidos, sándwiches y platos en Maicao y Uribia (La Guajira, Colombia). Menú con precios por sede y pedidos por WhatsApp.\n\n## Sedes\n${lines.join('\n')}\n\n## Páginas\n- [Inicio](${site}/): sedes, favoritos, galería y reseñas\n- [Menú por sede](${site}/menu): jugos, batidos, sándwiches y platos con precios\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const site = (env.VITE_SITE_URL || 'https://jugosbar.com').replace(/\/$/, '');
  const api = (env.VITE_API_URL || 'https://api.jugosbar.com').replace(/\/$/, '');
  return {
    base: '/',
    plugins: [react(), seoFiles(site, api)],
    server: { proxy: { '/api': 'http://127.0.0.1:8090' } },
    build: { outDir: 'build', emptyOutDir: true, target: 'es2019', cssMinify: true },
  };
});
