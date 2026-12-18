<?php
declare(strict_types=1);

// ====================================================================== formatos de salida
function fSede(array $s): array
{
    return ['id' => $s['slug'], 'n' => $s['numero'], 'name' => $s['nombre'], 'city' => $s['ciudad'], 'address' => $s['direccion'],
        'wa' => $s['whatsapp'], 'tel' => $s['telefono'] ?? '', 'tint' => $s['tinte'], 'activa' => true];
}

function fCat(array $c): array
{
    return ['id' => $c['slug'], 'name' => $c['nombre'], 'icon' => $c['icono'], 'orden' => (int) $c['orden'], 'activa' => true, 'productos' => (int) ($c['productos'] ?? 0)];
}

/** Foto de galería: src = máxima calidad; srcL = versión 2000 px; thumb = miniatura (carga rápida). w = ancho de src. */
function fFotoPublica(array $g): array
{
    $m = variantPath($g['imagen'], '_m');
    $l = variantPath($g['imagen'], '_l');
    $size = preg_match('#^uploads/#', (string) $g['imagen']) ? @getimagesize(__DIR__ . '/' . $g['imagen']) : false;
    return ['id' => (int) $g['id'], 'src' => imgUrl($g['imagen']), 'srcL' => $l ? imgUrl($l) : null, 'thumb' => $m ? imgUrl($m) : null,
        'w' => $size ? (int) $size[0] : null, 'alt' => $g['alt'], 'pos' => $g['pos_x'] . '% ' . $g['pos_y'] . '%'];
}

function fFoto(array $g): array
{
    return fFotoPublica($g) + ['pos_x' => (int) $g['pos_x'], 'pos_y' => (int) $g['pos_y'], 'visible' => true, 'orden' => (int) $g['orden']];
}

function fRed(array $x): array
{
    return ['id' => (int) $x['id'], 'kind' => $x['tipo'], 'label' => $x['etiqueta'], 'url' => $x['url'], 'on' => (bool) $x['activa'], 'orden' => (int) $x['orden']];
}

function fResena(array $x): array
{
    return ['id' => (int) $x['id'], 'n' => $x['nombre'], 'sede' => $x['sede_slug'], 'sedeName' => $x['sede_nombre'], 'stars' => (int) $x['estrellas'],
        't' => $x['comentario'], 'status' => $x['estado'], 'reply' => $x['respuesta'], 'src' => 'cliente', 'd' => ms($x['creado_en'])];
}

function config(): array
{
    $o = [];
    foreach (rows('SELECT clave, valor FROM configuracion') as $r) {
        $k = $r['clave'] === 'pasos' ? 'pasos_como_pedir' : $r['clave'];
        $o[$k] = in_array($k, ['ticker', 'pasos_como_pedir'], true) ? json_decode($r['valor'], true) : $r['valor'];
    }
    return $o;
}

// ====================================================================== públicas
function sitio(): array
{
    $sedes = rows('SELECT * FROM sedes ORDER BY orden, id');
    $menu = [];
    $m = rows('SELECT p.slug, c.slug AS cat, p.nombre, p.descripcion, p.color, p.destacado, p.imagen, ps.precio, s.slug AS sede
        FROM producto_sede ps JOIN productos p ON p.id = ps.producto_id JOIN categorias c ON c.id = p.categoria_id JOIN sedes s ON s.id = ps.sede_id
        WHERE ps.disponible = 1 AND p.activo = 1 ORDER BY c.orden, p.orden, p.id');
    foreach ($m as $x) {
        $menu[$x['sede']][] = ['id' => $x['slug'], 'cat' => $x['cat'], 'name' => $x['nombre'], 'desc' => $x['descripcion'], 'price' => (int) $x['precio'],
            'c' => $x['color'], 'featured' => (bool) $x['destacado'], 'img' => imgUrl($x['imagen'])];
    }
    $res = rows("SELECT r.*, s.slug AS sede_slug, s.nombre AS sede_nombre FROM resenas r JOIN sedes s ON s.id = r.sede_id
        WHERE r.estado = 'publicada' ORDER BY r.creado_en DESC, r.id DESC LIMIT 100");
    $sum = row("SELECT COUNT(*) AS total, COALESCE(ROUND(AVG(estrellas), 1), 0) AS promedio FROM resenas WHERE estado = 'publicada'");
    header('Cache-Control: public, max-age=30');
    return [
        'config' => config(),
        'sedes' => array_map('fSede', $sedes),
        'categorias' => array_map(fn ($c) => ['id' => $c['slug'], 'name' => $c['nombre'], 'icon' => $c['icono']], rows('SELECT * FROM categorias ORDER BY orden, id')),
        'menu' => $menu,
        'galeria' => array_map('fFotoPublica', rows('SELECT * FROM galeria ORDER BY orden, id')),
        'resenas' => array_map(fn ($x) => ['id' => (int) $x['id'], 'n' => $x['nombre'], 'sede' => $x['sede_nombre'], 'sedeId' => $x['sede_slug'], 'stars' => (int) $x['estrellas'],
            't' => $x['comentario'], 'reply' => $x['respuesta'], 'd' => ms($x['creado_en'])], $res),
        'rating' => ['total' => (int) $sum['total'], 'promedio' => (float) $sum['promedio']],
        'redes' => array_map(fn ($x) => ['id' => (int) $x['id'], 'kind' => $x['tipo'], 'label' => $x['etiqueta'], 'url' => $x['url'], 'on' => true],
            rows('SELECT * FROM redes_sociales WHERE activa = 1 ORDER BY orden, id')),
    ];
}

function resenaPublica(): never
{
    $b = body();
    $honey = str($b, 'web', 0, 200, false);
    $nombre = str($b, 'nombre', 2, 60);
    $sede = str($b, 'sede', 1, 40);
    $stars = intval_($b, 'estrellas', 1, 5);
    $txt = str($b, 'comentario', 5, 600);
    if ($honey) {
        out(['ok' => true, 'estado' => 'publicada'], 201); // bot: se finge éxito
    }
    if (preg_match('~https?://|www\.|\b[a-z0-9-]+\.(com|net|org|co|ru|xyz)\b~i', "$nombre $txt")) {
        invalid('comentario', 'No se permiten enlaces');
    }
    $s = row('SELECT id FROM sedes WHERE slug = ?', [$sede]) ?? invalid('sede', 'Sede no encontrada');
    // freno simple anti-spam: máximo 3 reseñas por minuto en todo el sitio con el mismo nombre
    if ((int) val("SELECT COUNT(*) FROM resenas WHERE nombre = ? AND creado_en > DATE_SUB(NOW(), INTERVAL 1 HOUR)", [$nombre]) >= 3) {
        fail(429, 'Demasiadas reseñas seguidas. Inténtalo más tarde.');
    }
    $mod = val("SELECT valor FROM configuracion WHERE clave = 'resenas_moderacion'") === '1';
    $estado = $mod ? 'pendiente' : 'publicada';
    q('INSERT INTO resenas (sede_id, nombre, estrellas, comentario, estado) VALUES (?,?,?,?,?)', [$s['id'], $nombre, $stars, $txt, $estado]);
    out(['ok' => true, 'estado' => $estado], 201);
}

function pedidoPublico(): never
{
    $b = body();
    if (!empty($b['web'])) {
        out(['ok' => true, 'codigo' => null, 'total' => 0], 201);
    }
    $sede = str($b, 'sede', 1, 40);
    $nombre = str($b, 'nombre', 0, 80, false);
    $tel = str($b, 'telefono', 0, 20, false);
    $dir = str($b, 'direccion', 0, 200, false);
    $pago = in_array($b['pago'] ?? '', ['efectivo', 'transferencia'], true) ? $b['pago'] : null;
    $items = $b['items'] ?? null;
    if (!is_array($items) || !$items || count($items) > 40) {
        invalid('items', 'Tu pedido está vacío');
    }
    $lines = [];
    foreach ($items as $it) {
        if (!is_array($it) || !is_string($it['id'] ?? null) || !is_int($it['qty'] ?? null) || $it['qty'] < 1 || $it['qty'] > 50) {
            invalid('items', 'Producto o cantidad inválidos');
        }
        $lines[$it['id']] = ($lines[$it['id']] ?? 0) + $it['qty'];
    }
    $s = row('SELECT id, nombre, whatsapp FROM sedes WHERE slug = ?', [$sede]) ?? invalid('sede', 'Sede no encontrada');
    // Los precios SIEMPRE salen de la BD: lo que mande el navegador se ignora
    $slugs = array_keys($lines);
    $in = implode(',', array_fill(0, count($slugs), '?'));
    $found = rows("SELECT p.id, p.slug, p.nombre, ps.precio FROM producto_sede ps JOIN productos p ON p.id = ps.producto_id
        WHERE ps.sede_id = ? AND ps.disponible = 1 AND p.activo = 1 AND p.slug IN ($in)", [$s['id'], ...$slugs]);
    $by = array_column($found, null, 'slug');
    $missing = array_values(array_diff($slugs, array_keys($by)));
    if ($missing) {
        fail(409, 'Algunos productos ya no están disponibles en esta sede', ['no_disponibles' => $missing]);
    }
    $total = 0;
    $outItems = [];
    foreach ($lines as $slug => $qty) {
        $price = (int) $by[$slug]['precio'];
        $total += $price * $qty;
        $outItems[] = ['pid' => (int) $by[$slug]['id'], 'id' => $slug, 'name' => $by[$slug]['nombre'], 'price' => $price, 'qty' => $qty, 'subtotal' => $price * $qty];
    }
    $pdo = db();
    $pdo->beginTransaction();
    try {
        try {
            q('INSERT INTO pedidos (sede_id, nombre, telefono, direccion, pago, total) VALUES (?,?,?,?,?,?)', [$s['id'], $nombre ?: null, $tel ?: null, $dir ?: null, $pago, $total]);
        } catch (Throwable $e) { // la BD aún no tiene la columna "pago": se guarda igual sin ella
            q('INSERT INTO pedidos (sede_id, nombre, telefono, direccion, total) VALUES (?,?,?,?,?)', [$s['id'], $nombre ?: null, $tel ?: null, $dir ?: null, $total]);
        }
        $id = lastId();
        foreach ($outItems as $l) {
            q('INSERT INTO pedido_items (pedido_id, producto_id, nombre, precio, cantidad) VALUES (?,?,?,?,?)', [$id, $l['pid'], $l['name'], $l['price'], $l['qty']]);
        }
        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        throw $e;
    }
    // El mensaje NO lleva precios ni total: el cajero consulta el valor real del pedido #id en el panel.
    $msg = "Hola {$s['nombre']}, quiero hacer un pedido (#$id):\n\n"
        . implode("\n", array_map(fn ($l) => "{$l['qty']}x {$l['name']}", $outItems))
        . ($nombre ? "\n\nNombre: $nombre" : '') . ($dir ? "\nDirección: $dir" : '')
        . ($pago ? "\nMétodo de pago: " . ($pago === 'transferencia' ? 'Transferencia' : 'Efectivo') : '');
    out(['ok' => true, 'codigo' => (string) $id, 'sede' => $sede, 'total' => $total,
        'items' => array_map(fn ($l) => array_diff_key($l, ['pid' => 1]), $outItems),
        'mensaje' => $msg, 'wa_url' => 'https://wa.me/' . $s['whatsapp'] . '?text=' . rawurlencode($msg)], 201);
}

// ====================================================================== sesión
function login(): array
{
    $b = body();
    $usuario = mb_strtolower((string) str($b, 'usuario', 1, 40));
    $pass = $b['password'] ?? null;
    if (!is_string($pass) || $pass === '' || strlen($pass) > 200) {
        invalid('password', 'Campo requerido');
    }
    $u = row('SELECT * FROM usuarios WHERE usuario = ? AND activo = 1', [$usuario]);
    // pequeño freno ante fuerza bruta
    usleep(random_int(150000, 350000));
    if ($u === null || !password_verify($pass, $u['password_hash'])) {
        fail(401, 'Usuario o contraseña incorrectos');
    }
    $u['sede_slug'] = $u['sede_id'] ? val('SELECT slug FROM sedes WHERE id = ?', [$u['sede_id']]) : null;
    return ['usuario' => profile($u), 'csrf' => makeToken((int) $u['id'])]; // "csrf" = token de sesión (el front lo guarda)
}

function me(): array
{
    $u = need();
    return ['usuario' => profile($u), 'csrf' => makeToken((int) $u['id'])];
}

function cambiarPassword(): array
{
    $u = need();
    $b = body();
    $actual = (string) ($b['actual'] ?? '');
    $nueva = (string) ($b['nueva'] ?? '');
    if (!password_verify($actual, $u['password_hash'])) {
        invalid('actual', 'La contraseña actual no es correcta');
    }
    checkPassword($nueva);
    q('UPDATE usuarios SET password_hash = ? WHERE id = ?', [password_hash($nueva, PASSWORD_DEFAULT), $u['id']]);
    log_('Contraseña cambiada');
    return ['ok' => true];
}

// ====================================================================== panel: resumen
function resumen(): array
{
    need('resumen.ver');
    $sc = scope();
    $sum = row("SELECT COUNT(*) AS total, COALESCE(ROUND(AVG(estrellas), 1), 0) AS promedio FROM resenas WHERE estado = 'publicada'");
    $totalP = (int) val('SELECT COUNT(*) FROM productos');
    $sedes = array_map(fn ($s) => ['id' => $s['slug'], 'name' => $s['nombre'], 'total' => $totalP,
        'en_sede' => (int) val('SELECT COUNT(*) FROM producto_sede ps JOIN productos p ON p.id = ps.producto_id WHERE ps.sede_id = ? AND ps.disponible = 1 AND p.activo = 1', [$s['id']])],
        rows('SELECT * FROM sedes' . ($sc ? ' WHERE id = ' . $sc : '') . ' ORDER BY orden, id'));
    $w = $sc ? ' AND sede_id = ' . $sc : '';
    return [
        'productos' => $totalP, 'categorias' => (int) val('SELECT COUNT(*) FROM categorias'), 'galeria' => (int) val('SELECT COUNT(*) FROM galeria'),
        'resenas' => ['publicadas' => (int) $sum['total'], 'promedio' => (float) $sum['promedio'], 'pendientes' => (int) val("SELECT COUNT(*) FROM resenas WHERE estado = 'pendiente'")],
        'menu_por_sede' => $sedes,
        'actividad' => array_map(fn ($l) => ['msg' => $l['mensaje'], 't' => ms($l['creado_en'])], rows('SELECT mensaje, creado_en FROM actividad ORDER BY id DESC LIMIT 12')),
        'pedidos' => [
            'nuevos' => (int) val("SELECT COUNT(*) FROM pedidos WHERE estado = 'nuevo'$w"),
            'ultimas_24h' => (int) val("SELECT COUNT(*) FROM pedidos WHERE creado_en > DATE_SUB(NOW(), INTERVAL 24 HOUR)$w"),
            'ventas_30d' => (int) val("SELECT COALESCE(SUM(total),0) FROM pedidos WHERE estado IN ('confirmado','entregado') AND creado_en > DATE_SUB(NOW(), INTERVAL 30 DAY)$w"),
        ],
    ];
}

// ====================================================================== panel: productos
const PROD_SQL = 'SELECT p.id, p.slug, p.nombre, p.descripcion, p.color, p.destacado, p.activo, p.orden, p.imagen, c.slug AS cat
    FROM productos p JOIN categorias c ON c.id = p.categoria_id';

function fProducto(array $p, array $avail): array
{
    return ['id' => $p['slug'], 'cat' => $p['cat'], 'name' => $p['nombre'], 'desc' => $p['descripcion'], 'c' => $p['color'], 'img' => imgUrl($p['imagen']),
        'featured' => (bool) $p['destacado'], 'activo' => (bool) $p['activo'], 'orden' => (int) $p['orden'], 'avail' => $avail];
}

function availFor(array $ids): array
{
    if (!$ids) {
        return [];
    }
    $in = implode(',', array_fill(0, count($ids), '?'));
    $sql = "SELECT ps.producto_id, s.slug, ps.disponible, ps.precio FROM producto_sede ps JOIN sedes s ON s.id = ps.sede_id WHERE ps.producto_id IN ($in)";
    $args = $ids;
    if (scope() !== null) {
        $sql .= ' AND s.id = ?';
        $args[] = scope();
    }
    $o = [];
    foreach (rows($sql . ' ORDER BY s.orden', $args) as $a) {
        $o[(int) $a['producto_id']][$a['slug']] = ['on' => (bool) $a['disponible'], 'price' => (int) $a['precio']];
    }
    return $o;
}

function productoUno(string $slug): array
{
    $r = row(PROD_SQL . ' WHERE p.slug = ?', [$slug]) ?? fail(404, 'Producto no encontrado');
    return fProducto($r, availFor([(int) $r['id']])[(int) $r['id']] ?? []);
}

function productosLista(): array
{
    need();
    $r = rows(PROD_SQL . ' ORDER BY p.orden, p.id DESC');
    $av = availFor(array_map('intval', array_column($r, 'id')));
    return ['datos' => array_map(fn ($x) => fProducto($x, $av[(int) $x['id']] ?? []), $r)];
}

function productoGuardar(?string $slug): array
{
    need('menu.gestionar');
    needGlobal();
    $b = body();
    $isNew = $slug === null;
    $nombre = str($b, 'nombre', 1, 80, $isNew);
    $desc = str($b, 'descripcion', 0, 300, false);
    $catSlug = str($b, 'categoria', 1, 40, $isNew);
    $color = str($b, 'color', 7, 7, false);
    if ($color !== null && !preg_match('/^#[0-9a-fA-F]{6}$/', $color)) {
        invalid('color', 'Color inválido');
    }
    $dest = bool_($b, 'destacado');
    $quitar = bool_($b, 'quitar_foto');
    $disp = $b['disponibilidad'] ?? [];
    if (!is_array($disp)) {
        invalid('disponibilidad', 'Formato inválido');
    }
    $sedes = array_column(rows('SELECT id, slug FROM sedes'), 'id', 'slug');
    $avail = [];
    foreach ($disp as $sSlug => $a) {
        if (!isset($sedes[$sSlug]) || !is_array($a)) {
            invalid("disponibilidad.$sSlug", 'Sede no encontrada');
        }
        $on = bool_($a, 'disponible') ?? false;
        $pr = intval_($a, 'precio', 0, 10000000, false) ?? 0;
        if ($on && $pr < 100) {
            invalid("disponibilidad.$sSlug.precio", 'Si está disponible, el precio debe ser de al menos $100');
        }
        $avail[$sSlug] = [$on, $pr];
    }
    $catId = null;
    if ($catSlug !== null) {
        $catId = val('SELECT id FROM categorias WHERE slug = ?', [$catSlug]) ?? invalid('categoria', 'Categoría no encontrada');
    }
    $file = uploaded('foto')[0] ?? null;
    $newImg = $file ? saveImage($file, 1000) : null;
    $old = null;
    if ($isNew) {
        if ($dest && $newImg === null) {
            invalid('destacado', 'Un producto destacado necesita foto');
        }
        $slug = uniqueSlug('productos', slugify((string) $nombre));
        q('UPDATE productos SET orden = orden + 1');
        q('INSERT INTO productos (slug, categoria_id, nombre, descripcion, color, imagen, destacado, orden) VALUES (?,?,?,?,?,?,?,1)',
            [$slug, $catId, $nombre, $desc ?? '', $color ?? '#62bf00', $newImg, (int) $dest]);
        $pid = lastId();
        foreach ($sedes as $sSlug => $sid) {
            [$on, $pr] = $avail[$sSlug] ?? [false, 0];
            q('INSERT INTO producto_sede (producto_id, sede_id, disponible, precio) VALUES (?,?,?,?)', [$pid, $sid, (int) $on, $pr]);
        }
        log_("Producto creado: $nombre");
    } else {
        $cur = row('SELECT * FROM productos WHERE slug = ?', [$slug]) ?? fail(404, 'Producto no encontrado');
        $pid = (int) $cur['id'];
        $img = $cur['imagen'];
        if ($newImg !== null) {
            $old = $img;
            $img = $newImg;
        } elseif ($quitar) {
            $old = $img;
            $img = null;
        }
        $destF = $dest ?? (bool) $cur['destacado'];
        if ($img === null) {
            if ($dest === true) {
                invalid('destacado', 'Un producto destacado necesita foto');
            }
            $destF = false;
        }
        q('UPDATE productos SET categoria_id = ?, nombre = ?, descripcion = ?, color = ?, imagen = ?, destacado = ? WHERE id = ?',
            [$catId ?? $cur['categoria_id'], $nombre ?? $cur['nombre'], $desc ?? $cur['descripcion'], $color ?? $cur['color'], $img, (int) $destF, $pid]);
        foreach ($avail as $sSlug => [$on, $pr]) {
            q('INSERT INTO producto_sede (producto_id, sede_id, disponible, precio) VALUES (?,?,?,?)
               ON DUPLICATE KEY UPDATE disponible = VALUES(disponible), precio = VALUES(precio)', [$pid, $sedes[$sSlug], (int) $on, $pr]);
        }
        log_('Producto guardado: ' . ($nombre ?? $cur['nombre']));
    }
    dropImage($old);
    return productoUno($slug);
}

function productoBorrar(string $slug): array
{
    need('menu.gestionar');
    needGlobal();
    $cur = row('SELECT id, nombre, imagen FROM productos WHERE slug = ?', [$slug]) ?? fail(404, 'Producto no encontrado');
    q('DELETE FROM productos WHERE id = ?', [$cur['id']]);
    dropImage($cur['imagen']);
    log_('Producto eliminado: ' . $cur['nombre']);
    return ['ok' => true];
}

function productoSede(string $slug, string $sedeSlug): array
{
    $u = need();
    $b = body();
    $on = bool_($b, 'disponible');
    $price = intval_($b, 'precio', 0, 10000000, false);
    if ($on === null && $price === null) {
        invalid('disponible', 'Envía disponible y/o precio');
    }
    if ($price !== null) {
        need('precios.gestionar');
    }
    if ($on !== null) {
        need('menu.gestionar');
    }
    $sede = row('SELECT * FROM sedes WHERE slug = ?', [$sedeSlug]) ?? fail(404, 'Sede no encontrada');
    needSede((int) $sede['id']);
    $prod = row('SELECT id, nombre FROM productos WHERE slug = ?', [$slug]) ?? fail(404, 'Producto no encontrado');
    $old = row('SELECT disponible, precio FROM producto_sede WHERE producto_id = ? AND sede_id = ?', [$prod['id'], $sede['id']]);
    $newOn = $on ?? ($old ? (bool) $old['disponible'] : false);
    $newPrice = $price ?? ($old ? (int) $old['precio'] : 0);
    if ($newOn && $newPrice < 100) {
        invalid('precio', 'El precio debe ser de al menos $100');
    }
    q('INSERT INTO producto_sede (producto_id, sede_id, disponible, precio) VALUES (?,?,?,?)
       ON DUPLICATE KEY UPDATE disponible = VALUES(disponible), precio = VALUES(precio)', [$prod['id'], $sede['id'], (int) $newOn, $newPrice]);
    if (!$old || (int) $old['precio'] !== $newPrice) {
        log_("Precio de {$prod['nombre']} en {$sede['nombre']}: " . ($old['precio'] ?? '—') . " → $newPrice");
    } elseif ($on !== null) {
        log_("{$prod['nombre']} " . ($newOn ? 'activado' : 'desactivado') . " en {$sede['nombre']}");
    }
    return productoUno($slug);
}

function menuCopiar(): array
{
    need('menu.gestionar');
    $b = body();
    $a = row('SELECT * FROM sedes WHERE slug = ?', [str($b, 'desde', 1, 40)]) ?? invalid('desde', 'Sede no encontrada');
    $c = row('SELECT * FROM sedes WHERE slug = ?', [str($b, 'hasta', 1, 40)]) ?? invalid('hasta', 'Sede no encontrada');
    if ($a['id'] === $c['id']) {
        invalid('hasta', 'Debe ser una sede distinta');
    }
    needSede((int) $c['id']);
    $st = q('INSERT INTO producto_sede (producto_id, sede_id, disponible, precio) SELECT producto_id, ?, disponible, precio FROM producto_sede WHERE sede_id = ?
        ON DUPLICATE KEY UPDATE disponible = VALUES(disponible), precio = VALUES(precio)', [$c['id'], $a['id']]);
    log_("Menú de {$a['nombre']} copiado a {$c['nombre']}");
    return ['ok' => true, 'filas' => $st->rowCount()];
}

// ====================================================================== panel: categorías
function catUna(string $slug): array
{
    return fCat(row('SELECT c.*, (SELECT COUNT(*) FROM productos p WHERE p.categoria_id = c.id) AS productos FROM categorias c WHERE c.slug = ?', [$slug]) ?? fail(404, 'Categoría no encontrada'));
}

function catLista(): array
{
    need();
    return ['datos' => array_map('fCat', rows('SELECT c.*, (SELECT COUNT(*) FROM productos p WHERE p.categoria_id = c.id) AS productos FROM categorias c ORDER BY c.orden, c.id'))];
}

const ICONOS = ['cup', 'shake', 'sandwich', 'plate', 'bowl'];

function catCrear(): never
{
    need('categorias.gestionar');
    $b = body();
    $nombre = str($b, 'nombre', 1, 60);
    $icono = str($b, 'icono', 1, 20, false) ?? 'cup';
    in_array($icono, ICONOS, true) || invalid('icono', 'Icono no válido');
    if (val('SELECT 1 FROM categorias WHERE nombre = ?', [$nombre]) !== null) {
        fail(409, 'Ya existe una categoría con ese nombre');
    }
    $slug = uniqueSlug('categorias', slugify((string) $nombre, 40));
    q('INSERT INTO categorias (slug, nombre, icono, orden) VALUES (?,?,?,?)', [$slug, $nombre, $icono, (int) val('SELECT COALESCE(MAX(orden),0)+1 FROM categorias')]);
    log_("Categoría creada: $nombre");
    out(catUna($slug), 201);
}

function catEditar(string $slug): array
{
    need('categorias.gestionar');
    $b = body();
    $cur = catUna($slug);
    $nombre = str($b, 'nombre', 1, 60, false);
    $icono = str($b, 'icono', 1, 20, false);
    if ($icono !== null && !in_array($icono, ICONOS, true)) {
        invalid('icono', 'Icono no válido');
    }
    if ($nombre !== null && val('SELECT 1 FROM categorias WHERE nombre = ? AND slug <> ?', [$nombre, $slug]) !== null) {
        fail(409, 'Ya existe una categoría con ese nombre');
    }
    q('UPDATE categorias SET nombre = ?, icono = ? WHERE slug = ?', [$nombre ?? $cur['name'], $icono ?? $cur['icon'], $slug]);
    return catUna($slug);
}

function catMover(string $slug): array
{
    need('categorias.gestionar');
    $dir = intval_(body(), 'dir', -1, 1);
    $ids = array_column(rows('SELECT slug FROM categorias ORDER BY orden, id'), 'slug');
    $i = array_search($slug, $ids, true);
    if ($i === false) {
        fail(404, 'Categoría no encontrada');
    }
    $j = $i + $dir;
    if ($j >= 0 && $j < count($ids)) {
        [$ids[$i], $ids[$j]] = [$ids[$j], $ids[$i]];
    }
    foreach ($ids as $n => $s) {
        q('UPDATE categorias SET orden = ? WHERE slug = ?', [$n + 1, $s]);
    }
    return catLista();
}

function catBorrar(string $slug): array
{
    need('categorias.gestionar');
    $c = catUna($slug);
    if ($c['productos'] > 0) {
        fail(409, "La categoría tiene {$c['productos']} producto(s). Muévelos o elimínalos primero.");
    }
    q('DELETE FROM categorias WHERE slug = ?', [$slug]);
    return ['ok' => true];
}

// ====================================================================== panel: galería
function galLista(): array
{
    need('galeria.gestionar');
    return ['datos' => array_map('fFoto', rows('SELECT * FROM galeria ORDER BY orden, id'))];
}

function galCrear(): never
{
    need('galeria.gestionar');
    $list = array_merge(uploaded('fotos'), uploaded('foto'));
    if (!$list) {
        fail(422, 'Envía al menos una foto');
    }
    if (count($list) > 10) {
        fail(422, 'Máximo 10 fotos por vez');
    }
    $alt = str(body(), 'alt', 0, 160, false);
    $ids = [];
    foreach ($list as $f) {
        $path = saveImage($f, 4096, 92, ['_m' => [960, 80], '_l' => [2000, 88]]); // máxima calidad + versiones livianas
        $name = $alt ?: trim((string) preg_replace('/[-_]+/', ' ', pathinfo((string) $f['name'], PATHINFO_FILENAME)));
        q('INSERT INTO galeria (imagen, alt, orden) VALUES (?,?,?)', [$path, mb_substr($name, 0, 160), (int) val('SELECT COALESCE(MAX(orden),0)+1 FROM galeria')]);
        $ids[] = lastId();
    }
    $in = implode(',', array_fill(0, count($ids), '?'));
    log_('Fotos agregadas a la galería: ' . count($ids));
    out(['datos' => array_map('fFoto', rows("SELECT * FROM galeria WHERE id IN ($in) ORDER BY id", $ids))], 201);
}

function galEditar(string $id): array
{
    need('galeria.gestionar');
    $b = body();
    $cur = row('SELECT * FROM galeria WHERE id = ?', [(int) $id]) ?? fail(404, 'Foto no encontrada');
    q('UPDATE galeria SET alt = ?, pos_x = ?, pos_y = ? WHERE id = ?', [str($b, 'alt', 0, 160, false) ?? $cur['alt'],
        intval_($b, 'pos_x', 0, 100, false) ?? $cur['pos_x'], intval_($b, 'pos_y', 0, 100, false) ?? $cur['pos_y'], (int) $id]);
    return fFoto(row('SELECT * FROM galeria WHERE id = ?', [(int) $id]));
}

function galBorrar(string $id): array
{
    need('galeria.gestionar');
    $cur = row('SELECT imagen FROM galeria WHERE id = ?', [(int) $id]) ?? fail(404, 'Foto no encontrada');
    q('DELETE FROM galeria WHERE id = ?', [(int) $id]);
    dropImage($cur['imagen']);
    return ['ok' => true];
}

function galOrden(): array
{
    need('galeria.gestionar');
    $ids = body()['ids'] ?? null;
    if (!is_array($ids)) {
        invalid('ids', 'Lista inválida');
    }
    foreach ($ids as $n => $i) {
        q('UPDATE galeria SET orden = ? WHERE id = ?', [$n + 1, (int) $i]);
    }
    return galLista();
}

// ====================================================================== panel: sedes y redes
function sedesLista(): array
{
    need();
    $sc = scope();
    return ['datos' => array_map('fSede', rows('SELECT * FROM sedes' . ($sc ? ' WHERE id = ' . $sc : '') . ' ORDER BY orden, id'))];
}

function normWa(string $in): ?string
{
    $d = preg_replace('/\D/', '', $in) ?? '';
    if (strlen($d) === 12 && str_starts_with($d, '57')) {
        $d = substr($d, 2);
    }
    return preg_match('/^3\d{9}$/', $d) ? '57' . $d : null;
}

function sedeEditar(string $slug): array
{
    need('sedes.gestionar');
    $b = body();
    $s = row('SELECT * FROM sedes WHERE slug = ?', [$slug]) ?? fail(404, 'Sede no encontrada');
    needSede((int) $s['id']);
    $wa = str($b, 'whatsapp', 0, 20, false);
    $waN = null;
    if ($wa !== null && $wa !== '') {
        $waN = normWa($wa) ?? invalid('whatsapp', 'Debe tener 10 dígitos y empezar por 3 (ejemplo: 301 760 3201)');
    }
    $tel = str($b, 'telefono', 0, 20, false);
    if ($tel && !preg_match('/^[0-9 +()-]{7,20}$/', $tel)) {
        invalid('telefono', 'Teléfono inválido');
    }
    q('UPDATE sedes SET nombre = ?, ciudad = ?, direccion = ?, whatsapp = ?, telefono = ? WHERE id = ?', [
        str($b, 'nombre', 1, 80, false) ?? $s['nombre'], str($b, 'ciudad', 1, 60, false) ?? $s['ciudad'], str($b, 'direccion', 1, 160, false) ?? $s['direccion'],
        $waN ?? $s['whatsapp'], $tel === null ? $s['telefono'] : ($tel === '' ? null : $tel), $s['id']]);
    log_('Datos de la sede actualizados: ' . $s['nombre']);
    return fSede(row('SELECT * FROM sedes WHERE slug = ?', [$slug]));
}

const KINDS = ['instagram', 'facebook', 'tiktok', 'youtube', 'x', 'web'];

/** '@usuario' o URL -> URL https + etiqueta. */
function social(string $kind, string $raw): ?array
{
    $v = trim($raw);
    if ($v === '') {
        return null;
    }
    if (preg_match('#^https?://#i', $v) || preg_match('#^[\w-]+(\.[\w-]+)*\.[a-z]{2,}(/|$)#i', $v)) {
        $url = preg_match('#^https?://#i', $v) ? preg_replace('#^http://#i', 'https://', $v) : 'https://' . $v;
        if (!filter_var($url, FILTER_VALIDATE_URL)) {
            return null;
        }
        return ['url' => $url, 'label' => mb_substr((string) preg_replace(['#^https?://(www\.)?#i', '#/$#'], '', $url), 0, 80)];
    }
    $h = ltrim($v, '@');
    if (!preg_match('/^[A-Za-z0-9._-]{1,60}$/', $h)) {
        return null;
    }
    $map = ['instagram' => ["https://www.instagram.com/$h/", "@$h"], 'facebook' => ["https://www.facebook.com/$h", $h], 'tiktok' => ["https://www.tiktok.com/@$h", "@$h"],
        'youtube' => ["https://www.youtube.com/@$h", "@$h"], 'x' => ["https://x.com/$h", "@$h"], 'web' => ["https://$h", $h]];
    [$url, $label] = $map[$kind] ?? $map['web'];
    return ['url' => $url, 'label' => $label];
}

function redesLista(): array
{
    need('redes.gestionar');
    return ['datos' => array_map('fRed', rows('SELECT * FROM redes_sociales ORDER BY orden, id'))];
}

function redCrear(): never
{
    need('redes.gestionar');
    $b = body();
    $tipo = str($b, 'tipo', 1, 20);
    in_array($tipo, KINDS, true) || invalid('tipo', 'Tipo no válido');
    $s = social($tipo, (string) str($b, 'valor', 1, 255)) ?? invalid('valor', 'Escribe un usuario (@jugosbar) o un enlace https válido');
    q('INSERT INTO redes_sociales (tipo, etiqueta, url, orden) VALUES (?,?,?,?)', [$tipo, $s['label'], $s['url'], (int) val('SELECT COALESCE(MAX(orden),0)+1 FROM redes_sociales')]);
    out(fRed(row('SELECT * FROM redes_sociales WHERE id = ?', [lastId()])), 201);
}

function redEditar(string $id): array
{
    need('redes.gestionar');
    $b = body();
    $cur = row('SELECT * FROM redes_sociales WHERE id = ?', [(int) $id]) ?? fail(404, 'Red social no encontrada');
    $tipo = str($b, 'tipo', 1, 20, false) ?? $cur['tipo'];
    in_array($tipo, KINDS, true) || invalid('tipo', 'Tipo no válido');
    $label = $cur['etiqueta'];
    $url = $cur['url'];
    if (($v = str($b, 'valor', 1, 255, false)) !== null) {
        $s = social($tipo, $v) ?? invalid('valor', 'Escribe un usuario (@jugosbar) o un enlace https válido');
        [$label, $url] = [$s['label'], $s['url']];
    }
    $act = bool_($b, 'activa');
    q('UPDATE redes_sociales SET tipo = ?, etiqueta = ?, url = ?, activa = ? WHERE id = ?', [$tipo, $label, $url, (int) ($act ?? (bool) $cur['activa']), (int) $id]);
    return fRed(row('SELECT * FROM redes_sociales WHERE id = ?', [(int) $id]));
}

function redBorrar(string $id): array
{
    need('redes.gestionar');
    q('DELETE FROM redes_sociales WHERE id = ?', [(int) $id]);
    return ['ok' => true];
}

function cfgVer(): array
{
    need('configuracion.gestionar');
    return ['config' => config()];
}

function cfgGuardar(): array
{
    need('configuracion.gestionar');
    $b = body();
    $set = [];
    foreach (['marca_nombre' => 60, 'marca_eslogan' => 120] as $k => $max) {
        if (($v = str($b, $k, 1, $max, false)) !== null) {
            $set[$k] = $v;
        }
    }
    if (isset($b['resenas_moderacion'])) {
        $set['resenas_moderacion'] = bool_($b, 'resenas_moderacion') ? '1' : '0';
    }
    if (isset($b['ticker']) && is_array($b['ticker'])) {
        $set['ticker'] = json_encode(array_values(array_filter(array_map(fn ($x) => is_string($x) ? mb_substr(trim($x), 0, 40) : '', $b['ticker']))), JSON_UNESCAPED_UNICODE);
    }
    if (isset($b['pasos_como_pedir']) && is_array($b['pasos_como_pedir'])) {
        $set['pasos'] = json_encode($b['pasos_como_pedir'], JSON_UNESCAPED_UNICODE);
    }
    foreach ($set as $k => $v) {
        q('INSERT INTO configuracion (clave, valor) VALUES (?,?) ON DUPLICATE KEY UPDATE valor = VALUES(valor)', [$k, $v]);
    }
    return ['config' => config()];
}

// ====================================================================== panel: reseñas
const RES_SQL = 'SELECT r.*, s.slug AS sede_slug, s.nombre AS sede_nombre FROM resenas r JOIN sedes s ON s.id = r.sede_id';

function resenaUna(int $id): array
{
    $x = row(RES_SQL . ' WHERE r.id = ?', [$id]) ?? fail(404, 'Reseña no encontrada');
    needSede((int) $x['sede_id']);
    return $x;
}

function resLista(): array
{
    need('resenas.moderar');
    [$page, $per, $off] = pageParams(100, 50);
    $w = [];
    $a = [];
    if (in_array($_GET['estado'] ?? '', ['pendiente', 'publicada', 'oculta'], true)) {
        $w[] = 'r.estado = ?';
        $a[] = $_GET['estado'];
    }
    if (scope() !== null) {
        $w[] = 'r.sede_id = ' . scope();
    }
    $where = $w ? ' WHERE ' . implode(' AND ', $w) : '';
    $total = (int) val("SELECT COUNT(*) FROM resenas r$where", $a);
    $r = rows(RES_SQL . "$where ORDER BY r.creado_en DESC, r.id DESC LIMIT $per OFFSET $off", $a);
    return paged(array_map('fResena', $r), $total, $page, $per);
}

function resCrear(): never
{
    need('resenas.moderar');
    $b = body();
    $s = row('SELECT id FROM sedes WHERE slug = ?', [str($b, 'sede', 1, 40)]) ?? invalid('sede', 'Sede no encontrada');
    needSede((int) $s['id']);
    $estado = str($b, 'estado', 1, 12, false) ?? 'publicada';
    in_array($estado, ['pendiente', 'publicada', 'oculta'], true) || invalid('estado', 'Estado no válido');
    q('INSERT INTO resenas (sede_id, nombre, estrellas, comentario, estado, respuesta) VALUES (?,?,?,?,?,?)',
        [$s['id'], str($b, 'nombre', 1, 60), intval_($b, 'estrellas', 1, 5), str($b, 'comentario', 1, 600), $estado, str($b, 'respuesta', 0, 600, false) ?? '']);
    out(fResena(resenaUna(lastId())), 201);
}

function resEditar(string $id): array
{
    need('resenas.moderar');
    $b = body();
    $x = resenaUna((int) $id);
    $estado = str($b, 'estado', 1, 12, false) ?? $x['estado'];
    in_array($estado, ['pendiente', 'publicada', 'oculta'], true) || invalid('estado', 'Estado no válido');
    q('UPDATE resenas SET nombre = ?, estrellas = ?, comentario = ?, estado = ?, respuesta = ? WHERE id = ?', [
        str($b, 'nombre', 1, 60, false) ?? $x['nombre'], intval_($b, 'estrellas', 1, 5, false) ?? $x['estrellas'], str($b, 'comentario', 1, 600, false) ?? $x['comentario'],
        $estado, str($b, 'respuesta', 0, 600, false) ?? $x['respuesta'], (int) $id]);
    log_('Reseña actualizada de ' . $x['nombre']);
    return fResena(resenaUna((int) $id));
}

function resEstado(string $id): array
{
    need('resenas.moderar');
    resenaUna((int) $id);
    $estado = str(body(), 'estado', 1, 12);
    in_array($estado, ['pendiente', 'publicada', 'oculta'], true) || invalid('estado', 'Estado no válido');
    q('UPDATE resenas SET estado = ? WHERE id = ?', [$estado, (int) $id]);
    log_("Reseña #$id: $estado");
    return fResena(resenaUna((int) $id));
}

function resBorrar(string $id): array
{
    need('resenas.moderar');
    resenaUna((int) $id);
    q('DELETE FROM resenas WHERE id = ?', [(int) $id]);
    return ['ok' => true];
}

// ====================================================================== panel: pedidos
const NEXT = ['nuevo' => ['confirmado', 'cancelado'], 'confirmado' => ['entregado', 'cancelado'], 'entregado' => [], 'cancelado' => []];
const PED_SQL = 'SELECT p.*, s.slug AS sede_slug, s.nombre AS sede_nombre FROM pedidos p JOIN sedes s ON s.id = p.sede_id';

function fPedido(array $x, ?array $items = null): array
{
    $o = ['codigo' => (string) $x['id'], 'sede' => $x['sede_slug'], 'sedeName' => $x['sede_nombre'], 'cliente' => $x['nombre'], 'telefono' => $x['telefono'],
        'direccion' => $x['direccion'], 'notas' => null, 'total' => (int) $x['total'], 'estado' => $x['estado'], 'creado' => ms($x['creado_en']), 'siguientes' => NEXT[$x['estado']] ?? []];
    if ($items !== null) {
        $o['items'] = $items;
    }
    return $o;
}

function pedLista(): array
{
    need('pedidos.ver');
    [$page, $per, $off] = pageParams(100, 20);
    $w = [];
    $a = [];
    if (isset(NEXT[$_GET['estado'] ?? ''])) {
        $w[] = 'p.estado = ?';
        $a[] = $_GET['estado'];
    }
    if (!empty($_GET['sede']) && is_string($_GET['sede'])) {
        $w[] = 's.slug = ?';
        $a[] = $_GET['sede'];
    }
    if (scope() !== null) {
        $w[] = 'p.sede_id = ' . scope();
    }
    $where = $w ? ' WHERE ' . implode(' AND ', $w) : '';
    $total = (int) val("SELECT COUNT(*) FROM pedidos p JOIN sedes s ON s.id = p.sede_id$where", $a);
    return paged(array_map('fPedido', rows(PED_SQL . "$where ORDER BY p.id DESC LIMIT $per OFFSET $off", $a)), $total, $page, $per);
}

function pedUno(string $id): array
{
    need('pedidos.ver');
    $x = row(PED_SQL . ' WHERE p.id = ?', [(int) $id]) ?? fail(404, 'Pedido no encontrado');
    needSede((int) $x['sede_id']);
    return $x;
}

function pedVer(string $id): array
{
    $x = pedUno($id);
    $items = rows('SELECT nombre AS name, precio AS price, cantidad AS qty, precio * cantidad AS subtotal FROM pedido_items WHERE pedido_id = ? ORDER BY id', [$x['id']]);
    return fPedido($x, array_map(fn ($i) => ['name' => $i['name'], 'price' => (int) $i['price'], 'qty' => (int) $i['qty'], 'subtotal' => (int) $i['subtotal']], $items));
}

function pedEstado(string $id): array
{
    need('pedidos.gestionar');
    $x = pedUno($id);
    $to = str(body(), 'estado', 1, 20);
    if (!in_array($to, NEXT[$x['estado']] ?? [], true)) {
        fail(409, 'No se puede pasar de "' . $x['estado'] . '" a "' . $to . '"');
    }
    q('UPDATE pedidos SET estado = ? WHERE id = ?', [$to, $x['id']]);
    log_("Pedido #{$x['id']}: $to");
    return pedVer($id);
}

// ====================================================================== panel: usuarios (solo admin)
const USR_SQL = 'SELECT u.*, s.slug AS sede_slug FROM usuarios u LEFT JOIN sedes s ON s.id = u.sede_id';

function fUsuario(array $u): array
{
    return ['id' => (int) $u['id'], 'usuario' => $u['usuario'], 'email' => '', 'nombre' => $u['nombre'], 'rol' => $u['rol'], 'sede' => $u['sede_slug'],
        'activo' => (bool) $u['activo'], 'totp_activo' => false, 'debe_cambiar_password' => false, 'bloqueado' => false, 'ultimo_login' => null];
}

function usrLista(): array
{
    need('usuarios.gestionar');
    return ['datos' => array_map('fUsuario', rows(USR_SQL . ' ORDER BY u.id')), 'roles' => [['codigo' => 'admin', 'nombre' => 'Administrador'], ['codigo' => 'editor', 'nombre' => 'Editor de menú']]];
}

function usrCrear(): never
{
    need('usuarios.gestionar');
    $b = body();
    $usuario = mb_strtolower((string) str($b, 'usuario', 3, 40));
    if (!preg_match('/^[a-z0-9._-]+$/', $usuario)) {
        invalid('usuario', 'Solo letras, números, punto, guion y guion bajo');
    }
    if (val('SELECT 1 FROM usuarios WHERE usuario = ?', [$usuario]) !== null) {
        fail(409, 'Ese usuario ya existe');
    }
    $rol = str($b, 'rol', 1, 10);
    in_array($rol, ['admin', 'editor'], true) || invalid('rol', 'Rol no válido');
    $sedeId = null;
    if (!empty($b['sede'])) {
        $sedeId = val('SELECT id FROM sedes WHERE slug = ?', [(string) $b['sede']]) ?? invalid('sede', 'Sede no encontrada');
    }
    $pass = (string) ($b['password'] ?? '');
    $gen = $pass === '';
    if ($gen) {
        $pass = substr(strtr(base64_encode(random_bytes(12)), '+/=', 'abc'), 0, 12) . '7A';
    }
    checkPassword($pass);
    q('INSERT INTO usuarios (usuario, nombre, password_hash, rol, sede_id) VALUES (?,?,?,?,?)', [$usuario, str($b, 'nombre', 1, 80), password_hash($pass, PASSWORD_DEFAULT), $rol, $sedeId]);
    $newId = lastId();
    log_("Usuario creado: $usuario");
    $o = fUsuario(row(USR_SQL . ' WHERE u.id = ?', [$newId]));
    if ($gen) {
        $o['password_temporal'] = $pass;
    }
    out($o, 201);
}

function usrEditar(string $id): array
{
    $me = need('usuarios.gestionar');
    $b = body();
    $u = row(USR_SQL . ' WHERE u.id = ?', [(int) $id]) ?? fail(404, 'Usuario no encontrado');
    $activo = bool_($b, 'activo');
    if ($activo === false && (int) $u['id'] === (int) $me['id']) {
        fail(409, 'No puedes desactivarte a ti mismo');
    }
    $rol = str($b, 'rol', 1, 10, false) ?? $u['rol'];
    in_array($rol, ['admin', 'editor'], true) || invalid('rol', 'Rol no válido');
    $sedeId = $u['sede_id'];
    if (array_key_exists('sede', $b)) {
        $sedeId = $b['sede'] ? (val('SELECT id FROM sedes WHERE slug = ?', [(string) $b['sede']]) ?? invalid('sede', 'Sede no encontrada')) : null;
    }
    q('UPDATE usuarios SET nombre = ?, rol = ?, sede_id = ?, activo = ? WHERE id = ?', [str($b, 'nombre', 1, 80, false) ?? $u['nombre'], $rol, $sedeId, (int) ($activo ?? (bool) $u['activo']), $u['id']]);
    log_('Usuario actualizado: ' . $u['usuario']);
    return fUsuario(row(USR_SQL . ' WHERE u.id = ?', [$u['id']]));
}

function usrReset(string $id): array
{
    need('usuarios.gestionar');
    $u = row('SELECT id, usuario FROM usuarios WHERE id = ?', [(int) $id]) ?? fail(404, 'Usuario no encontrado');
    $tmp = substr(strtr(base64_encode(random_bytes(12)), '+/=', 'abc'), 0, 12) . '7A';
    q('UPDATE usuarios SET password_hash = ? WHERE id = ?', [password_hash($tmp, PASSWORD_DEFAULT), $u['id']]);
    log_('Contraseña restablecida: ' . $u['usuario']);
    return ['ok' => true, 'password_temporal' => $tmp];
}

// ====================================================================== rutas
function routes(): array
{
    return [
        ['GET', '/sitio', fn () => sitio()],
        ['POST', '/resenas', fn () => resenaPublica()],
        ['POST', '/pedidos', fn () => pedidoPublico()],

        ['POST', '/auth/login', fn () => login()],
        ['GET', '/auth/me', fn () => me()],
        ['POST', '/auth/logout', fn () => ['ok' => true]],
        ['POST', '/auth/password', fn () => cambiarPassword()],

        ['GET', '/admin/resumen', fn () => resumen()],
        ['GET', '/admin/productos', fn () => productosLista()],
        ['POST', '/admin/productos', fn () => out(productoGuardar(null), 201)],
        ['GET', '/admin/productos/{slug}', fn ($p) => need() ? productoUno($p['slug']) : null],
        ['PUT', '/admin/productos/{slug}', fn ($p) => productoGuardar($p['slug'])],
        ['DELETE', '/admin/productos/{slug}', fn ($p) => productoBorrar($p['slug'])],
        ['PATCH', '/admin/productos/{slug}/sedes/{sede}', fn ($p) => productoSede($p['slug'], $p['sede'])],
        ['POST', '/admin/menu/copiar', fn () => menuCopiar()],

        ['GET', '/admin/categorias', fn () => catLista()],
        ['POST', '/admin/categorias', fn () => catCrear()],
        ['PUT', '/admin/categorias/{slug}', fn ($p) => catEditar($p['slug'])],
        ['POST', '/admin/categorias/{slug}/mover', fn ($p) => catMover($p['slug'])],
        ['DELETE', '/admin/categorias/{slug}', fn ($p) => catBorrar($p['slug'])],

        ['GET', '/admin/galeria', fn () => galLista()],
        ['POST', '/admin/galeria', fn () => galCrear()],
        ['POST', '/admin/galeria/reordenar', fn () => galOrden()],
        ['PUT', '/admin/galeria/{id}', fn ($p) => galEditar($p['id'])],
        ['DELETE', '/admin/galeria/{id}', fn ($p) => galBorrar($p['id'])],

        ['GET', '/admin/resenas', fn () => resLista()],
        ['POST', '/admin/resenas', fn () => resCrear()],
        ['PUT', '/admin/resenas/{id}', fn ($p) => resEditar($p['id'])],
        ['PATCH', '/admin/resenas/{id}/estado', fn ($p) => resEstado($p['id'])],
        ['DELETE', '/admin/resenas/{id}', fn ($p) => resBorrar($p['id'])],

        ['GET', '/admin/sedes', fn () => sedesLista()],
        ['PUT', '/admin/sedes/{slug}', fn ($p) => sedeEditar($p['slug'])],

        ['GET', '/admin/redes', fn () => redesLista()],
        ['POST', '/admin/redes', fn () => redCrear()],
        ['PUT', '/admin/redes/{id}', fn ($p) => redEditar($p['id'])],
        ['DELETE', '/admin/redes/{id}', fn ($p) => redBorrar($p['id'])],

        ['GET', '/admin/configuracion', fn () => cfgVer()],
        ['PUT', '/admin/configuracion', fn () => cfgGuardar()],

        ['GET', '/admin/pedidos', fn () => pedLista()],
        ['GET', '/admin/pedidos/{id}', fn ($p) => pedVer($p['id'])],
        ['PATCH', '/admin/pedidos/{id}/estado', fn ($p) => pedEstado($p['id'])],

        ['GET', '/admin/usuarios', fn () => usrLista()],
        ['POST', '/admin/usuarios', fn () => usrCrear()],
        ['PUT', '/admin/usuarios/{id}', fn ($p) => usrEditar($p['id'])],
        ['POST', '/admin/usuarios/{id}/reset-password', fn ($p) => usrReset($p['id'])],
    ];
}
