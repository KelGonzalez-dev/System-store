# Jugos Bar · Front (React + Vite + Tailwind)

## Probar en tu PC
    npm install
    npm run dev          → http://localhost:5173
Ya viene apuntando a la API real (https://api.jugosbar.com), no hay que configurar nada.

## Publicar
1. Abre `.env.production` y cambia `VITE_SITE_URL=https://jugosbar.com` por el dominio real donde subirás el sitio (sin "/" al final).
2. `npm run build`
3. Sube TODO el contenido de la carpeta `build/` a la raíz del dominio (incluye el archivo oculto `.htaccess`, necesario para que /menu/boscan funcione al recargar).

## Google (SEO)
- Se generan solos: `robots.txt` (bloquea /admin) y `sitemap.xml` (inicio, /menu y las 4 sedes).
- En Google Search Console: agrega tu dominio → verifica (por DNS, o pega la etiqueta `google-site-verification` en `index.html`, hay un comentario donde ponerla) → "Sitemaps" → escribe `sitemap.xml` → Enviar. Luego, en "Inspección de URLs", pide indexar `/` y cada `/menu/sede`.
- Cada sede tiene su propia URL con título, descripción y datos estructurados (Restaurant: dirección, teléfono, tipo de comida), que es lo que usa Google para mostrarte en Maicao y Uribia.
- Para aparecer en Google Maps y en el recuadro de "Jugos Bar" al buscar, crea además un Perfil de Negocio de Google por cada sede (gratis, business.google.com) con la misma dirección y teléfono.

## Idiomas (ES / EN / PT / AR)
- El sitio detecta el idioma del teléfono o navegador y se abre en ese idioma (árabe va de derecha a izquierda).
- El visitante puede cambiarlo con el botón del globo (ES · EN · PT · AR); se recuerda en su equipo.
- Enlace directo a un idioma: `https://tu-dominio.com/?lang=ar`
- El panel /admin siempre queda en español.
- El mensaje de WhatsApp llega a la sede en español para que el cajero lo entienda.
- Productos nuevos creados en el panel se muestran como fueron escritos; para traducirlos agrega una fila en `src/i18n/phrases.js`.

## Logo y colores oficiales (manual de marca, Pimienta Studio)
- El logo sale de los trazados vectoriales del PDF del manual: `src/data/brandLogo.js`. No lo redibujes ni lo deformes.
- Colores: Verde `#85C223`, Cider `#A77E45`, Cereza `#E0005B`, Magenta `#903172`.
- Fondo oscuro o blanco: logo a color. Sobre el verde (tema claro y cargador): logo blanco con el símbolo al 40 %.
- Íconos (favicon, apple-touch) e imagen para compartir (og-image) ya usan el logo oficial.
