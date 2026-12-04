# API Jugos Bar (versión simple) — api.jugosbar.com

PHP 8.1+ sin framework. Requiere extensiones `pdo_mysql`, `gd`, `fileinfo` (vienen en casi todos los hosting).

## Subir al servidor (cPanel)
1. En cPanel, el subdominio `api.jugosbar.com` apunta a una carpeta (ej. `public_html/api-jugos-bar`). Sube **todo el contenido de esta carpeta** ahí (`index.php`, `lib.php`, `handlers.php`, `.htaccess`, `config.example.php`, carpeta `uploads/`).
2. Copia `config.example.php` → `config.php` y pon los datos de MySQL (usuario/clave de cPanel) y un `app_key` largo y aleatorio.
3. Dale permiso de escritura (755 o 775) a la carpeta `uploads/`.
4. Prueba en el navegador: `https://api.jugosbar.com/sitio` debe mostrar un JSON con sedes, menú, reseñas…
5. Importa antes `jugos_bar.sql` (ya lo hiciste). Usuario inicial del panel: `admin` / `JugosBar2026` → **cámbiala al entrar** (Panel → Seguridad).

## Conectar el sitio
Al compilar el front: `VITE_API_URL=https://api.jugosbar.com npm run build` (ya viene en `.env.production`).
En `config.php`, `origenes` acepta `['*']` para empezar; cuando tengas el dominio final ponlo: `['https://tu-sitio.com']`.

## Qué incluye
- Sesión con token firmado (HMAC) enviado en `Authorization: Bearer`; contraseñas con `password_hash`.
- Consultas preparadas (PDO), precios y totales del pedido siempre recalculados en el servidor.
- Fotos subidas: validadas y re-codificadas a WebP con nombre aleatorio (`uploads/`).
- Roles: `admin` (todo) y `editor` (menú, precios, categorías, galería, reseñas y pedidos; si tiene sede asignada solo esa sede).
- Reseñas: se publican al instante. Para que queden "pendientes" hasta aprobarlas:
  `INSERT INTO configuracion (clave, valor) VALUES ('resenas_moderacion','1');`

## Endpoints
Público: `GET /sitio`, `POST /pedidos`, `POST /resenas`. Auth: `POST /auth/login`, `GET /auth/me`, `POST /auth/password`.
Panel (`/admin/...`): resumen, productos (+ `/sedes/{sede}`), menu/copiar, categorias, galeria, resenas, sedes, redes, configuracion, pedidos, usuarios.
