<?php
// Copia este archivo como config.php y llena tus datos. NO subas config.php a ningún repositorio.
return [
    'db_host' => 'localhost',
    'db_name' => 'jugos_bar',
    'db_user' => 'USUARIO_MYSQL',
    'db_pass' => 'CLAVE_MYSQL',

    // Cualquier texto largo y aleatorio (firma las sesiones del panel). Si lo cambias, se cierran todas las sesiones.
    'app_key' => 'CAMBIA-ESTO-por-un-texto-largo-y-aleatorio-de-40-caracteres',

    // Dominios del sitio web que pueden usar la API. '*' = cualquiera (válido para empezar).
    'origenes' => ['*'],

    // URL pública de esta API (sin / al final). Si lo dejas vacío se detecta solo.
    'api_url' => 'https://api.jugosbar.com',

    // Pon true SOLO un momento si la API da "Error interno del servidor": mostrará la causa. Luego vuelve a false.
    'debug' => false,

    // Horas que dura la sesión del panel.
    'sesion_horas' => 72,
];
