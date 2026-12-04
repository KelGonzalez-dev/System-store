<?php
declare(strict_types=1);

require __DIR__ . '/lib.php';
require __DIR__ . '/handlers.php';

mb_internal_encoding('UTF-8');
ini_set('display_errors', '0');
cors();

// servidor de desarrollo de PHP: sirve archivos estáticos (en Apache lo hace .htaccess)
if (PHP_SAPI === 'cli-server' && is_file(__DIR__ . parse_url((string) $_SERVER['REQUEST_URI'], PHP_URL_PATH)) && !str_ends_with((string) parse_url((string) $_SERVER['REQUEST_URI'], PHP_URL_PATH), '.php')) {
    return false;
}

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
// Los formularios con foto se envían por POST + cabecera de sobrescritura (PHP no lee multipart en PUT)
if ($method === 'POST' && !empty($_SERVER['HTTP_X_HTTP_METHOD_OVERRIDE'])) {
    $o = strtoupper($_SERVER['HTTP_X_HTTP_METHOD_OVERRIDE']);
    if (in_array($o, ['PUT', 'PATCH', 'DELETE'], true)) {
        $method = $o;
    }
}

$path = rawurldecode((string) parse_url((string) ($_SERVER['REQUEST_URI'] ?? '/'), PHP_URL_PATH));
$dir = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '')), '/');
if ($dir !== '' && str_starts_with($path, $dir)) {
    $path = substr($path, strlen($dir));
}
$path = '/' . trim((string) preg_replace('#^/api/v1#', '', $path), '/');

try {
    foreach (routes() as [$m, $pattern, $fn]) {
        $re = '#^' . preg_replace('#\{(\w+)\}#', '(?P<$1>[A-Za-z0-9_.-]{1,80})', $pattern) . '$#';
        if ($m === ($method === 'HEAD' ? 'GET' : $method) && preg_match($re, $path, $mm)) {
            $p = array_filter($mm, 'is_string', ARRAY_FILTER_USE_KEY);
            $r = $fn($p);
            out($r ?? ['ok' => true]);
        }
    }
    if ($path === '/') {
        out(['api' => 'Jugos Bar', 'estado' => 'ok']);
    }
    fail(404, 'No encontrado');
} catch (ApiError $e) {
    out(['error' => $e->getMessage()] + $e->extra, $e->status);
} catch (Throwable $e) {
    error_log('[jugos-bar] ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    // Con 'debug' => true en config.php se muestra la causa (solo para diagnóstico; apágalo después)
    out(['error' => 'Error interno del servidor'] + (cfg('debug') ? ['detalle' => $e->getMessage(), 'archivo' => basename($e->getFile()) . ':' . $e->getLine()] : []), 500);
}
