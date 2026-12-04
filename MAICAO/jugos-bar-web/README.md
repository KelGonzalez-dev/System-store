# Jugos Bar · sitio web

React + Vite + Tailwind. Sin backend.

    npm install
    npm start
    npm run build

## Qué editar (todo en `src/data/content.js`)

- `SEDES`: nombre, dirección y WhatsApp de cada sede (los números actuales son de ejemplo)
- `ITEMS`: menú. Cada producto puede ser exclusivo de sedes (`only`), excluirse de otras (`not`) o cambiar de precio por sede (`adj`)
- `INSTAGRAM`: enlace y usuario
- Fotos: objeto `IMG` (fotos gratis de Unsplash). Para usar fotos propias, cambia la función `photo`
- Logo: `public/logo.svg`, `public/favicon.svg` y `src/data/logoData.js` (usado en el loading y la barra)
- Colores y fuentes: `tailwind.config.js` e `index.html`
- Modo claro y oscuro: variables al inicio de `src/index.css` (`--s1`, `--s2`, `--card`, `--fg`, `--acc`). El botón está en la barra y la elección se guarda en el navegador

## Panel administrativo (demostración)

- Se entra por el punto casi invisible al final de la página (pie de página), o con `#/admin` en la dirección.
- Usuario `admin` y contraseña `demo1234` (solo demo, sin servidor).
- Todo vive en memoria: los cambios se ven al instante en el sitio, pero se pierden al recargar. Para producción hace falta un backend con base de datos y acceso real.
- Reseñas: las que deja un cliente se publican al instante; en el panel se pueden responder, ocultar, editar o eliminar.
- Menú: al entrar a "Menú por sede" siempre se elige primero la sede (hay un banner que indica cuál se está editando) y se puede copiar el menú de otra sede.
- Sedes y contactos: WhatsApp (pedidos), teléfono y dirección de cada sede. Redes sociales: agregar, editar, ocultar o eliminar.
- Datos y lógica: `src/hooks/useStore.jsx`. Pantallas: `src/pages/Admin.jsx` y `src/admin/`.
