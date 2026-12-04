<?php
declare(strict_types=1);

// ------------------------------------------------------------------ configuración y respuesta
function cfg(string $k, mixed $d = null): mixed
{
    static $c = null;
    $c ??= (is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : []);
    return $c[$k] ?? $d;
}

final class ApiError extends Exception
{
    public function __construct(public int $status, string $msg, public array $extra = [])
    {
        parent::__construct($msg);
    }
}

function fail(int $status, string $msg, array $extra = []): never
{
    throw new ApiError($status, $msg, $extra);
}

function invalid(string $campo, string $msg): never
{
    fail(422, 'Datos inválidos', ['detalles' => [$campo => $msg]]);
}

function out(mixed $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PARTIAL_OUTPUT_ON_ERROR);
    exit;
}

function cors(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $ok = cfg('origenes', ['*']);
    if (in_array('*', $ok, true)) {
        header('Access-Control-Allow-Origin: *');
    } elseif ($origin !== '' && in_array($origin, $ok, true)) {
        header("Access-Control-Allow-Origin: $origin");
        header('Vary: Origin');
    }
    header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-HTTP-Method-Override');
    header('Access-Control-Max-Age: 86400');
}

function baseUrl(): string
{
    $u = (string) cfg('api_url', '');
    if ($u !== '') {
        return rtrim($u, '/');
    }
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
    return ($https ? 'https' : 'http') . '://' . ($_SERVER['HTTP_HOST'] ?? 'localhost') . rtrim(dirname($_SERVER['SCRIPT_NAME'] ?? ''), '/\\');
}

// ------------------------------------------------------------------ base de datos
function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $dsn = 'mysql:host=' . cfg('db_host', 'localhost') . ';dbname=' . cfg('db_name', 'jugos_bar') . ';charset=utf8mb4';
        if (cfg('db_socket')) {
            $dsn = 'mysql:unix_socket=' . cfg('db_socket') . ';dbname=' . cfg('db_name', 'jugos_bar') . ';charset=utf8mb4';
        }
        $pdo = new PDO($dsn, (string) cfg('db_user'), (string) cfg('db_pass'), [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        $pdo->exec("SET time_zone = '+00:00'"); // todas las fechas en UTC
    }
    return $pdo;
}

function q(string $sql, array $args = []): PDOStatement
{
    $st = db()->prepare($sql);
    $st->execute($args);
    return $st;
}

function rows(string $sql, array $args = []): array
{
    return q($sql, $args)->fetchAll();
}

function row(string $sql, array $args = []): ?array
{
    $r = q($sql, $args)->fetch();
    return $r === false ? null : $r;
}

function val(string $sql, array $args = []): mixed
{
    $r = q($sql, $args)->fetchColumn();
    return $r === false ? null : $r;
}

function lastId(): int
{
    return (int) db()->lastInsertId();
}

function ms(?string $utc): ?int
{
    return $utc === null ? null : strtotime($utc . ' UTC') * 1000;
}

// ------------------------------------------------------------------ entrada
function body(): array
{
    static $b = null;
    if ($b !== null) {
        return $b;
    }
    if (str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'multipart/form-data')) {
        $d = json_decode((string) ($_POST['datos'] ?? '{}'), true);
        return $b = is_array($d) ? $d : [];
    }
    $raw = file_get_contents('php://input');
    $d = $raw === '' || $raw === false ? [] : json_decode($raw, true);
    if (!is_array($d)) {
        fail(400, 'JSON inválido');
    }
    return $b = $d;
}

function str(array $d, string $k, int $min = 0, int $max = 255, bool $req = true): ?string
{
    if (!array_key_exists($k, $d) || $d[$k] === null) {
        if ($req) {
            invalid($k, 'Campo requerido');
        }
        return null;
    }
    if (!is_string($d[$k]) && !is_int($d[$k])) {
        invalid($k, 'Texto inválido');
    }
    $v = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', (string) $d[$k]) ?? '');
    $len = mb_strlen($v);
    if ($len < $min || ($req && $len === 0 && $min > 0)) {
        invalid($k, $min > 1 ? "Mínimo $min caracteres" : 'Campo requerido');
    }
    if ($len > $max) {
        invalid($k, "Máximo $max caracteres");
    }
    return $v;
}

function intval_(array $d, string $k, int $min, int $max, bool $req = true): ?int
{
    if (!array_key_exists($k, $d) || $d[$k] === null || $d[$k] === '') {
        if ($req) {
            invalid($k, 'Campo requerido');
        }
        return null;
    }
    if (!is_numeric($d[$k]) || (int) $d[$k] != $d[$k]) {
        invalid($k, 'Debe ser un número entero');
    }
    $n = (int) $d[$k];
    if ($n < $min || $n > $max) {
        invalid($k, "Debe estar entre $min y $max");
    }
    return $n;
}

function bool_(array $d, string $k): ?bool
{
    if (!array_key_exists($k, $d) || $d[$k] === null) {
        return null;
    }
    return filter_var($d[$k], FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE) ?? invalid($k, 'Debe ser verdadero o falso');
}

function slugify(string $s, int $max = 55): string
{
    $s = mb_strtolower($s);
    $s = strtr($s, ['á' => 'a', 'é' => 'e', 'í' => 'i', 'ó' => 'o', 'ú' => 'u', 'ü' => 'u', 'ñ' => 'n']);
    $s = trim((string) preg_replace('/[^a-z0-9]+/', '-', $s), '-');
    return substr($s === '' ? 'item' : $s, 0, $max);
}

function uniqueSlug(string $table, string $base): string
{
    if (!in_array($table, ['productos', 'categorias'], true)) {
        throw new InvalidArgumentException();
    }
    $slug = $base;
    for ($i = 2; val("SELECT 1 FROM $table WHERE slug = ?", [$slug]) !== null; $i++) {
        $slug = substr($base, 0, 50) . '-' . $i;
    }
    return $slug;
}

function paged(array $items, int $total, int $page, int $per): array
{
    return ['datos' => $items, 'pagina' => $page, 'por_pagina' => $per, 'total' => $total, 'paginas' => max(1, (int) ceil($total / $per))];
}

function pageParams(int $max = 100, int $def = 25): array
{
    $p = max(1, (int) ($_GET['pagina'] ?? 1));
    $n = min($max, max(1, (int) ($_GET['por_pagina'] ?? $def)));
    return [$p, $n, ($p - 1) * $n];
}

// ------------------------------------------------------------------ sesión (token firmado, sin tablas extra)
function b64(string $s): string
{
    return rtrim(strtr(base64_encode($s), '+/', '-_'), '=');
}

function makeToken(int $uid): string
{
    $p = b64(json_encode(['u' => $uid, 'e' => time() + 3600 * (int) cfg('sesion_horas', 72)]));
    return $p . '.' . b64(hash_hmac('sha256', $p, (string) cfg('app_key', ''), true));
}

function tokenUser(): ?array
{
    static $u = false;
    if ($u !== false) {
        return $u;
    }
    $h = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
    if (!preg_match('/^Bearer\s+([\w.-]+)$/', $h, $m) || substr_count($m[1], '.') !== 1) {
        return $u = null;
    }
    [$p, $sig] = explode('.', $m[1]);
    if (!hash_equals(b64(hash_hmac('sha256', $p, (string) cfg('app_key', ''), true)), $sig)) {
        return $u = null;
    }
    $d = json_decode((string) base64_decode(strtr($p, '-_', '+/')), true);
    if (!is_array($d) || ($d['e'] ?? 0) < time()) {
        return $u = null;
    }
    $r = row('SELECT u.*, s.slug AS sede_slug FROM usuarios u LEFT JOIN sedes s ON s.id = u.sede_id WHERE u.id = ? AND u.activo = 1', [(int) ($d['u'] ?? 0)]);
    return $u = $r;
}

const PERMS_EDITOR = ['resumen.ver', 'menu.gestionar', 'precios.gestionar', 'categorias.gestionar', 'galeria.gestionar', 'resenas.moderar', 'pedidos.ver', 'pedidos.gestionar'];
const PERMS_ADMIN = ['resumen.ver', 'menu.gestionar', 'precios.gestionar', 'categorias.gestionar', 'galeria.gestionar', 'resenas.moderar',
    'sedes.gestionar', 'redes.gestionar', 'pedidos.ver', 'pedidos.gestionar', 'configuracion.gestionar', 'usuarios.gestionar'];

function perms(array $u): array
{
    return $u['rol'] === 'admin' ? PERMS_ADMIN : PERMS_EDITOR;
}

function profile(array $u): array
{
    return ['id' => (int) $u['id'], 'usuario' => $u['usuario'], 'nombre' => $u['nombre'], 'email' => '', 'rol' => $u['rol'],
        'sede' => $u['sede_slug'], 'permisos' => perms($u), 'totp_activo' => false, 'debe_cambiar_password' => false];
}

/** Exige sesión (y un permiso, si se indica). Devuelve el usuario. */
function need(?string $perm = null): array
{
    $u = tokenUser();
    if ($u === null) {
        fail(401, 'Sesión no válida. Ingresa de nuevo.');
    }
    if ($perm !== null && !in_array($perm, perms($u), true)) {
        fail(403, 'No tienes permiso para esto');
    }
    return $u;
}

/** Usuarios limitados a una sede: solo pueden tocar esa sede. */
function scope(): ?int
{
    $u = tokenUser();
    return $u && $u['rol'] !== 'admin' && $u['sede_id'] !== null ? (int) $u['sede_id'] : null;
}

function needSede(int $sedeId): void
{
    $s = scope();
    if ($s !== null && $s !== $sedeId) {
        fail(403, 'Solo puedes gestionar tu sede');
    }
}

function needGlobal(): void
{
    if (scope() !== null) {
        fail(403, 'Esta acción es solo para usuarios con acceso a todas las sedes');
    }
}

function log_(string $msg): void
{
    $u = tokenUser();
    q('INSERT INTO actividad (usuario_id, mensaje) VALUES (?,?)', [$u['id'] ?? null, mb_substr($msg, 0, 200)]);
}

function checkPassword(string $p): void
{
    if (mb_strlen($p) < 8) {
        invalid('password', 'La contraseña debe tener al menos 8 caracteres');
    }
}

// ------------------------------------------------------------------ imágenes
function imgUrl(?string $v): string
{
    if ($v === null || $v === '') {
        return '';
    }
    return preg_match('#^https?://#i', $v) ? $v : baseUrl() . '/' . ltrim($v, '/');
}

/** Codifica una imagen GD a WebP (o JPG si el servidor no tiene WebP). Devuelve [bytes, extensión]. */
function encodeImage(GdImage $img, int $q): array
{
    ob_start();
    if (function_exists('imagewebp')) {
        imagewebp($img, null, $q);
        return [(string) ob_get_clean(), 'webp'];
    }
    imagejpeg($img, null, $q);
    return [(string) ob_get_clean(), 'jpg'];
}

function scaleTo(GdImage $im, int $maxSide): GdImage
{
    $w = imagesx($im);
    $h = imagesy($im);
    $k = min(1.0, $maxSide / max($w, $h));
    if ($k >= 1.0) {
        return $im;
    }
    $s = imagescale($im, max(1, (int) round($w * $k)), max(1, (int) round($h * $k)), IMG_BICUBIC);
    return $s === false ? $im : $s;
}

/**
 * Valida, re-codifica (quita código incrustado) y guarda con nombre aleatorio. Devuelve la ruta relativa.
 * $variants: versiones más pequeñas para que la web cargue rápido, ej. ['_m' => [960, 80], '_l' => [2000, 88]]
 * (se guardan junto al archivo principal: abc.webp, abc_m.webp, abc_l.webp). Solo se crean si la foto es más grande.
 */
function saveImage(array $f, int $maxSide, int $quality = 82, array $variants = []): string
{
    if (($f['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK || !is_uploaded_file((string) ($f['tmp_name'] ?? ''))) {
        fail(422, 'No se pudo recibir la imagen');
    }
    if ($f['size'] > 30 * 1024 * 1024) {
        fail(413, 'La imagen supera 30 MB');
    }
    @ini_set('memory_limit', '768M');
    $bytes = (string) file_get_contents($f['tmp_name']);
    $mime = (new finfo(FILEINFO_MIME_TYPE))->buffer($bytes);
    if (!in_array($mime, ['image/jpeg', 'image/png', 'image/webp'], true)) {
        fail(422, 'Formato no permitido. Usa JPG, PNG o WebP (si es HEIC de iPhone, súbela como "Más compatible" o conviértela a JPG).');
    }
    $info = @getimagesizefromstring($bytes);
    if ($info === false || $info[0] * $info[1] > 60_000_000) {
        fail(422, 'Imagen inválida o con demasiados píxeles (máximo 60 megapíxeles)');
    }
    // evita que PHP se quede sin memoria con fotos enormes
    $limit = (int) preg_replace_callback('/^(\d+)([KMG]?)$/i', fn ($m) => (string) ((int) $m[1] * (['' => 1, 'K' => 1024, 'M' => 1048576, 'G' => 1073741824][strtoupper($m[2])])), (string) ini_get('memory_limit'));
    if ($limit > 0 && $info[0] * $info[1] * 4 * 2.3 > $limit - memory_get_usage()) {
        fail(422, 'La foto es demasiado grande para procesarla en este servidor. Redúcela un poco e inténtalo de nuevo.');
    }
    $im = @imagecreatefromstring($bytes);
    unset($bytes);
    if ($im === false) {
        fail(422, 'La imagen está dañada');
    }
    if ($mime === 'image/jpeg' && function_exists('exif_read_data')) {
        $ex = @exif_read_data($f['tmp_name']);
        $rot = match (is_array($ex) ? ($ex['Orientation'] ?? 1) : 1) { 3 => 180, 6 => -90, 8 => 90, default => 0 };
        if ($rot) {
            $r = imagerotate($im, $rot, 0);
            if ($r !== false) {
                $im = $r;
            }
        }
    }
    $flat = static function (GdImage $src): GdImage { // fondo blanco (por si el PNG tiene transparencia)
        $c = imagecreatetruecolor(imagesx($src), imagesy($src));
        imagefill($c, 0, 0, imagecolorallocate($c, 255, 255, 255));
        imagecopy($c, $src, 0, 0, 0, 0, imagesx($src), imagesy($src));
        return $c;
    };
    $main = $flat(scaleTo($im, $maxSide));
    $dir = __DIR__ . '/uploads';
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }
    $base = bin2hex(random_bytes(12));
    [$data, $ext] = encodeImage($main, $quality);
    if ($data === '' || file_put_contents("$dir/$base.$ext", $data) === false) {
        fail(500, 'No se pudo guardar la imagen (revisa permisos de la carpeta uploads)');
    }
    $mw = imagesx($main);
    $mh = imagesy($main);
    foreach ($variants as $suf => [$side, $q]) {
        if (max($mw, $mh) <= $side && $suf !== '_m') {
            continue; // no tiene sentido una versión "grande" más pequeña que el original
        }
        [$vd] = encodeImage($flat(scaleTo($main, $side)), $q);
        if ($vd !== '') {
            file_put_contents("$dir/$base$suf.$ext", $vd);
        }
    }
    return "uploads/$base.$ext";
}

/** Ruta de una versión (_m, _l) si el archivo existe, si no null. */
function variantPath(?string $path, string $suf): ?string
{
    if (!$path || !preg_match('#^(uploads/[a-f0-9]{24})\.(webp|jpg)$#', $path, $m)) {
        return null;
    }
    $p = $m[1] . $suf . '.' . $m[2];
    return is_file(__DIR__ . '/' . $p) ? $p : null;
}

function dropImage(?string $path): void
{
    if ($path && preg_match('#^uploads/[a-f0-9]{24}\.(webp|jpg)$#', $path)) {
        // solo se borra si ya nadie la usa
        if (val('SELECT 1 FROM productos WHERE imagen = ? LIMIT 1', [$path]) === null && val('SELECT 1 FROM galeria WHERE imagen = ? LIMIT 1', [$path]) === null) {
            @unlink(__DIR__ . '/' . $path);
            foreach (['_m', '_l'] as $suf) {
                if ($v = variantPath($path, $suf)) {
                    @unlink(__DIR__ . '/' . $v);
                }
            }
        }
    }
}

/** Archivos subidos con una clave ('foto' o 'fotos[]') -> lista plana de entradas tipo $_FILES. */
function uploaded(string $key): array
{
    $f = $_FILES[$key] ?? null;
    if (!$f) {
        return [];
    }
    if (!is_array($f['name'])) {
        return $f['error'] === UPLOAD_ERR_NO_FILE ? [] : [$f];
    }
    $o = [];
    foreach (array_keys($f['name']) as $i) {
        if ($f['error'][$i] !== UPLOAD_ERR_NO_FILE) {
            $o[] = ['name' => $f['name'][$i], 'tmp_name' => $f['tmp_name'][$i], 'size' => $f['size'][$i], 'error' => $f['error'][$i]];
        }
    }
    return $o;
}
