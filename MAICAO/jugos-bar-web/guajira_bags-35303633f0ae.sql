-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Servidor: sdb-73.hosting.stackcp.net
-- Tiempo de generación: 15-12-2026 a las 23:04:17
-- Versión del servidor: 10.11.19-MariaDB-log
-- Versión de PHP: 8.3.37

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `guajira_bags-35303633f0ae`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

CREATE TABLE `categorias` (
  `id` int(11) NOT NULL,
  `nombre` varchar(80) NOT NULL,
  `slug` varchar(90) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `tallas` varchar(255) DEFAULT NULL,
  `orden` int(11) NOT NULL DEFAULT 0,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `creado_en` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `categorias`
--

INSERT INTO `categorias` (`id`, `nombre`, `slug`, `descripcion`, `tallas`, `orden`, `activo`, `creado_en`) VALUES
(1, 'Mochilas recamadas', 'recamadas', NULL, 'Mini,Mediana,Grande', 1, 1, '2026-10-24 05:17:42'),
(2, 'Mochilas doble uso', 'doble-uso', NULL, 'Mini,Mediana', 2, 1, '2026-10-24 05:17:42'),
(3, 'Mochilas primavera', 'primavera', NULL, 'Mini,Mediana', 3, 1, '2026-10-24 05:17:42'),
(4, 'Mochilas tradicionales', 'tradicionales', NULL, 'Mini,Mediana,Grande', 4, 1, '2026-10-24 05:17:42'),
(5, 'Mochilones Wayuu', 'mochilones', NULL, 'Mini,Mediana,Grande', 5, 1, '2026-10-24 05:17:42'),
(6, 'Sobres Wayuu', 'sobres', NULL, NULL, 6, 1, '2026-10-24 05:17:42'),
(7, 'Bolsos exclusivos', 'exclusivos', NULL, NULL, 7, 1, '2026-10-24 05:17:42'),
(8, 'Christmas Collection Golden Magic', 'christmas-collection-golden-magic', NULL, NULL, 8, 1, '2026-12-13 15:30:52');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `galeria`
--

CREATE TABLE `galeria` (
  `id` int(11) NOT NULL,
  `url` text NOT NULL,
  `caption` varchar(300) DEFAULT NULL,
  `orden` smallint(6) NOT NULL DEFAULT 0,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `creado_en` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `galeria`
--

INSERT INTO `galeria` (`id`, `url`, `caption`, `orden`, `activo`, `creado_en`) VALUES
(17, '/uploads/galeria/3fed43b84febbf1e7bb88e6350d85aba.webp', NULL, 3, 1, '2026-10-22 01:51:29'),
(19, '/uploads/galeria/f63ab52f1da820e7dcdfde01022ec7f8.webp', 'Tradición y elegancia en cada detalle ', 4, 1, '2026-10-22 02:07:54'),
(20, '/uploads/galeria/b41ca34dd667753b6f49635b1530be94.webp', NULL, 5, 1, '2026-10-22 02:09:49'),
(21, '/uploads/galeria/e37d86381526b42b65ba8e193f5c3376.webp', 'Cada mochila cuenta una historia ancestral ', 6, 1, '2026-10-22 02:11:33'),
(22, '/uploads/galeria/751a7d8141e0f7f5853550adebbde101.webp', 'Arena del desierto ', 7, 1, '2026-10-22 02:13:26');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `codigo` varchar(60) DEFAULT NULL,
  `categoria_id` int(11) DEFAULT NULL,
  `talla` varchar(30) DEFAULT NULL,
  `nombre` varchar(200) NOT NULL,
  `descripcion` text NOT NULL,
  `descripcion_larga` text DEFAULT NULL,
  `precio` decimal(12,2) NOT NULL CHECK (`precio` >= 0),
  `imagen_url` text DEFAULT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `creado_en` datetime NOT NULL DEFAULT current_timestamp(),
  `actualizado_en` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `codigo`, `categoria_id`, `talla`, `nombre`, `descripcion`, `descripcion_larga`, `precio`, `imagen_url`, `activo`, `creado_en`, `actualizado_en`) VALUES
(4, NULL, 1, NULL, 'Mochila bailarina', 'Mini recamada', 'Elaborada 100% a mano por artesanos de la etnia wayuu\r\nMedias aproximados de 16 a 17 cm de altura ', 95000.00, '/uploads/productos/6736dd5f1a51388a0da92949d2f79631.webp', 1, '2026-09-05 23:57:55', '2026-10-26 02:01:06'),
(5, NULL, 3, NULL, 'Mochila Wayuu mini contemporánea', 'Mini contemporánea', 'Elaborada 100% a mano por artesanos de la etnia wayuu\r\nMedias aproximados de 16 a 17 cm de altura ', 90000.00, '/uploads/productos/41a54c8a312a35d1fa771587ff6169ca.webp', 1, '2026-09-06 00:17:51', '2026-10-26 01:57:56'),
(10, NULL, 1, 'Mini', 'Mochila VICTORIA', 'Con una altura aproximada de 15 a 17 cm, su tamaño compacto es ideal para llevar tus esenciales y complementar tus looks de manera práctica y estilosa. Detalles  * Base: blanco hueso * Recamado: camel * Detalles: perlas doradas y canutillo * Altura: 15–17 cm aprox. * Elaboración: artesanal * Estilo: elegante, sofisticado y versátil', 'Mochila Wayuu elaborada artesanalmente sobre una base en blanco hueso, cuidadosamente recamada en tonos camel, creando una combinación cálida, elegante y sofisticada.', 90000.00, '/uploads/productos/98b3c6454d068f1f96a2150eebab7ec4.jpg', 1, '2026-09-09 21:05:07', '2026-10-26 01:54:38'),
(13, NULL, 3, 'Mediana', 'Mochila VALERIA', 'Sus acabados dorados aportan un toque de elegancia y luminosidad, convirtiéndola en una opción perfecta para complementar desde looks casuales hasta outfits más especiales.', 'combina la esencia artesanal Wayuu con una estética moderna, femenina y sofisticada. Su diseño contemporáneo la convierte en una pieza versátil y especial, ideal para quienes buscan un accesorio diferente que destaque por sus detalles.\r\n    Referencia: Mediana Contemporánea\r\n* Tipo: Mochila Wayuu contemporánea\r\n* Tamaño: Mediana \r\n* Elaboración: artesanal\r\n* Estilo: contemporáneo, elegante y sofisticado\r\n* Medidas 21-23 cm de altura ', 140000.00, '/uploads/productos/ad84b3704c0a6804b9c05ba5e263d087.webp', 1, '2026-09-09 21:31:04', '2026-10-26 01:57:33'),
(14, NULL, 1, 'Mini', 'Mochila perla Rose', 'Una pieza sutil y sofisticada, perfecta para elevar cualquier look con ese toque especial de Guajira Bags.', 'Delicada y sofisticada, esta pieza combina una base en blanco hueso con un elegante recamado en tonos perla rosé, creando un acabado femenino, luminoso y muy exclusivo.\r\n• Tamaño: Mini \r\n•Medidas aproximadas 16-17 cm de altura \r\n• Base: Blanco hueso\r\n• Recamado: Perla rosé\r\n• Estilo: Contemporáneo · Elegante · Femenino\r\n• Acabado: Detalles artesanales cuidadosamente trabajados', 95000.00, '/uploads/productos/3c84bbdedba9bde4897276899c8fb270.webp', 1, '2026-09-10 02:03:25', '2026-10-26 01:48:29'),
(15, NULL, 1, 'Mini', 'Mochila Alessia', 'Una combinación sofisticada  y detalles que logra un equilibrio perfecto entre elegancia y esencia artesanal.', 'Una combinación sofisticada de tonos atemporales y detalles  que logra un equilibrio perfecto entre elegancia y esencia artesanal. \r\nDescripción \r\n• Tamaño: Mini\r\n• Base: Caqui\r\n• Recamado: Dorado\r\n• Altura aproximada: 16–17 cm\r\n• Estilo: Contemporáneo · Elegante · Sofisticado\r\n• Acabado: Detalles dorados que aportan luminosidad y un toque de lujo.', 90000.00, '/uploads/productos/7f7adee535456dd75ca2cdb0ae45a2ec.jpg', 1, '2026-09-10 02:07:32', '2026-10-28 00:55:49'),
(16, NULL, 3, 'Mini', 'Mochila Mini Éclat Floral', 'Una pieza versátil y especial, perfecta para quienes prefieren los tonos neutros pero aman los detalles que hacen la diferencia.', 'Una combinación sofisticada de tonos tierra y detalles dorados que logra un equilibrio perfecto entre elegancia y esencia artesanal. \r\nDescripción \r\nTamaño: Mini\r\n• Base: Beigs\r\n• Recamado: Dorado\r\n• Altura aproximada: 16–17 cm\r\n• Estilo: Contemporáneo · Elegante · Sofisticado\r\n• Acabado: Detalles dorados que aportan luminosidad y un toque de lujo.', 110000.00, '/uploads/productos/1dd06534ca3d4b876d903afea00b0a90.webp', 1, '2026-09-10 02:15:55', '2026-10-26 01:44:35'),
(17, NULL, 4, 'Grande', 'Mochila wayuu tradicional', 'Mochila Wayuu', 'Mochila  Wayuu tradicional \r\nMedidas 28-30 cm de alto \r\nElaborada 100% a mano por artesanos wayuu', 110000.00, '/uploads/productos/f8835df962c6b5d4a808916b502c638b.jpg', 1, '2026-09-10 03:25:49', '2026-10-26 01:45:11'),
(18, NULL, 4, 'Mini', 'Mochila Isabella', 'Mochila Alessia ✨  Delicada y sofisticada, con una hermosa base beige, detalles de borlas decorativas y un elegante asa trenzada que resalta su acabado artesanal.  🤍 Base: Beige 📏 Altura aproximada: 16–17 cm ✨ Asa trenzada ✨ Detalle de borlas ✨ Elaborada artesanalmente  Diseño exclusivo y versátil', 'Diseño artesanal con un toque sofisticado y lleno de movimiento. Cuenta con delicadas borlas decorativas y un hermoso asa trenzada, detalles que realzan su estilo único y femenino.\r\nDescripción \r\n*Base: Beige\r\n *Altura aproximada: 16–17 cm\r\n* Asa trenzada\r\n* Detalle de borlas\r\n* Elaborada artesanalmente\r\n* Diseño exclusivo y versátil', 50000.00, '/uploads/productos/759fe06db9541602f380fb8e60bb9784.jpg', 1, '2026-09-11 18:00:40', '2026-10-26 12:52:51'),
(19, NULL, 4, 'Mini', 'Mochila  Alessia', 'Delicada y sofisticada', 'Diseño artesanal con un toque sofisticado y lleno de movimiento Cuenta con delicadas borlas decorativas  y un hermoso  asa trenzada,  detalles que realzan su estilo único y femenino.\r\nDescripción \r\nAltura aproximada: 16–17 cm\r\n* Asa trenzada\r\n* Detalle de borlas\r\n* Elaborada artesanalmente\r\n *Diseño exclusivo y versátil\r\n*Blanco hueso ', 50000.00, '/uploads/productos/ed56247de6c467c60dc70fad20c0a226.webp', 1, '2026-09-11 18:05:27', '2026-10-26 12:52:42'),
(20, NULL, 7, NULL, 'Mochila Siena', 'Diseño sofisticado y delicado, elaborado artesanalmente en cordón de seda color camel.', 'Diseño sofisticado y delicado, elaborado artesanalmente en cordón de seda color camel. Su estructura de aro le aporta un acabado especial y femenino, ideal para complementar tus looks con un toque de elegancia artesanal.', 120000.00, '/uploads/productos/d75eadb4691c9e9dc7b62f789fc07fde.webp', 1, '2026-09-11 18:17:34', '2026-10-26 12:43:37'),
(22, NULL, 1, 'Mini', 'Mochila mini perla', 'Una referencia sutil y especial, perfecta para quienes aman los detalles artesanales y los diseños con personalidad.', 'Delicada y sofisticada, esta mochila en tono blanco hueso destaca por su elegante recamado floral en blanco, acompañado de delicadas perlas blancas que aportan luz y textura a su diseño. Sus pompones complementan la pieza con un toque femenino y encantador.\r\nDescripción \r\n*Medidas aproximadas: 16–17 cm de altura.\r\n*Diseño: Mini\r\n*Color base: Blanco hueso\r\n*Detalles: Perlas blancas, recamado bordado floral y pompones.', 90000.00, '/uploads/productos/6262795a2a8ebe5897354a6804982ee3.jpg', 1, '2026-09-11 22:33:17', '2026-10-26 01:40:50'),
(23, NULL, 3, 'Mini', 'Mochila mini Floré', 'Elaborada artesanalmente, cuidando cada detalle para lograr una pieza única y especial\\. Su formato mini es perfecto para complementar tus looks con un toque de elegancia y encanto\\.', 'Una pieza delicada y sofisticada que celebra la belleza de los detalles. Su base en tono beige se realza con hermosas flores en 3D, creando un diseño femenino, romántico y lleno de textura.\r\nReferencia: Mini Primavera\r\nColor: Beige\r\nDiseño: Flores en 3D\r\nElaboración: Artesanal\r\nAltura aproximada: 16–17 cm', 110000.00, '/uploads/productos/ddbc63383c97293ef4fe1dcfd4fd5985.webp', 1, '2026-09-11 22:38:35', '2026-10-26 01:38:39'),
(24, NULL, 3, 'Mini', 'Mochila Mini Floré Soleil', 'Su diseño artesanal y formato mini la convierten en el complemento perfecto para darle luz y personalidad a cualquier look.', 'Una pieza delicada y sofisticada que combina la calidez del amarillo con la elegancia de una base beige. Sus flores en 3D, cuidadosamente elaboradas,\r\nSu diseño artesanal y formato mini la convierten en el complemento perfecto para darle luz y personalidad a cualquier look.\r\nDescripción \r\nColor: Beige con flores amarillas\r\nDiseño: Flores en 3D\r\nElaboración: Artesanal\r\nAltura aproximada: 16–17 cm', 110000.00, '/uploads/productos/51e5c906c076ec034a95b74d618d2b94.jpg', 1, '2026-09-11 22:40:58', '2026-10-26 01:35:17'),
(28, NULL, 3, NULL, 'Mochila Jardín imperial', 'Mochila artesanal con delicados detalles florales, elaborada a mano y perfecta para darle un toque femenino y sofisticado a tus looks.', 'Mochila artesanal elaborada cuidadosamente a mano, con un hermoso diseño floral en tonos delicados que resaltan su esencia femenina y sofisticada. \r\nMedidas aproximadas 21-23 cm de altura \r\nAsa decorada en lentejuelas doradas \r\nForro y bolsillo interior \r\nDoble cordón y pompones ', 140000.00, '/uploads/productos/48a1000423c239f5d7993a149a1260a3.webp', 1, '2026-10-04 17:46:45', '2026-10-26 01:33:55'),
(29, NULL, 3, 'Mediana', 'Mochila Noir Nude', 'Una combinación sofisticada y femenina que destaca por el contraste de sus flores negras sobre una delicada base nude.', 'Una combinación sofisticada y femenina que destaca por el contraste de sus flores negras sobre una delicada base nude.\r\n Tamaño mediano\r\n• Medidas aproximadas: 22–23 cm de altura\r\n• Diseño contemporáneo y exclusivo\r\n• Flores en tonos negro y nude\r\n•asa decorada en lentejuelas \r\n• Elaborada artesanalmente, cuidando cada detalle', 130000.00, '/uploads/productos/d6a028d8dc280e00a34b33acc671a1f0.webp', 1, '2026-10-04 18:41:52', '2026-10-26 01:37:06'),
(30, NULL, 2, 'Mini', 'Mochila  Amélie doble uso', 'Una pieza elegante y sofisticada que combina la intensidad del negro con delicados detalles en dorado y perlas, creando un diseño femenino y lleno de personalidad.', 'Una pieza elegante y sofisticada que combina la intensidad del negro con delicados detalles en dorado y perlas, creando un diseño femenino y lleno de personalidad.\r\n• Tamaño mini\r\n• Diseño doble uso: asa corta y asa larga\r\n• Asa corta decorada con delicadas perlas\r\n• Flores en tonos dorados\r\n• Detalles con perlas doradas y negras\r\nMedidas aproximadas 15-17 cm de altura \r\n•Forro interior \r\n• Elaborada artesanalmente, cuidando cada detalle\r\n• Perfecta para llevar tus esenciales con mucho estilo', 110000.00, '/uploads/productos/6b49453ddd88fc1980c536ceb533abf3.jpg', 1, '2026-10-04 18:47:32', '2026-10-26 01:30:14'),
(31, NULL, 1, 'Mini', 'Aurelia Bleu', 'Una combinación delicada y fresca que destaca por sus detalles en azul sobre una elegante base blanco hueso, complementada con pompones que aportan un toque juvenil y encantador.', 'Una combinación delicada y fresca que destaca por sus detalles en azul sobre una elegante base blanco hueso, complementada con pompones que aportan un toque juvenil y encantador.\r\n• Tamaño mini\r\n• Base en tono blanco hueso\r\n• Detalles en azul\r\n• Pompones decorativos\r\n• Diseño artesanal y exclusivo\r\nMedidas 15-17 cm de altura \r\n• Ideal para darle un toque fresco y especial a tus looks', 95000.00, '/uploads/productos/b7f5daa936512837eaaaca2909c8c7ee.jpg', 1, '2026-10-04 18:57:45', '2026-10-26 01:29:34'),
(32, NULL, 1, 'Mini', 'Mochila Gold mini', 'Una pieza encantadora y sofisticada que combina una base en tono caqui con delicadas flores y mariposas elaboradas en lentejuelas, creando un diseño lleno de brillo, feminidad y personalidad. Sus borlas aportan movimiento y un toque artesanal que la hace aún más especial.', 'Una pieza encantadora y sofisticada que combina una base en tono caqui con delicadas flores y mariposas elaboradas en lentejuelas, creando un diseño lleno de brillo, feminidad y personalidad. Sus borlas aportan movimiento y un toque artesanal que la hace aún más especial.\r\n• Tamaño mini\r\n• Base en tono caqui\r\n• Flores y mariposas decoradas con lentejuelas\r\n• Borlas decorativas\r\n• Diseño artesanal y exclusivo\r\n• Ideal para añadir un toque romántico y sofisticado a tus looks', 90000.00, '/uploads/productos/5bffe1724d43381dc6bc75ecd784381c.jpg', 1, '2026-10-04 19:02:24', '2026-10-26 17:33:54'),
(34, NULL, 2, 'Mediana', 'Mochila doble uso', 'Elegancia artesanal', 'Diseño exclusivo \r\nMedidas 20-23 cm de altura ', 140000.00, '/uploads/productos/bb87dab25c3479e8e2c94ed6c7d711a2.webp', 1, '2026-10-20 23:56:53', '2026-10-26 01:08:41'),
(35, NULL, 1, 'Mediana', 'Aurora boreal', 'Delicada y elegante', 'Mediana \r\nMedidas 20-23 cm  de altura ', 130000.00, '/uploads/productos/f8c71150fde2a48f37c88f917709cb44.webp', 1, '2026-10-21 00:00:29', '2026-10-26 01:08:06'),
(36, NULL, 1, 'Mediana', 'Mochila Katia', 'Delicada y elegante', 'Mediana \r\nMedidas 20-23 cm de altura ', 130000.00, '/uploads/productos/9d6465afa93ce822928f14e5b01b92a7.jpg', 1, '2026-10-21 00:01:45', '2026-10-26 01:05:16'),
(38, NULL, 1, 'Mediana', 'Mochila Rose perlas mediana', 'Mochila exclusiva', 'Mediana\r\nMedida aproximada 20-22 cm de alto ', 130000.00, '/uploads/productos/6d32e1856c81048a7471fb3078ddcb12.webp', 1, '2026-10-21 01:32:47', '2026-10-26 00:56:24'),
(45, NULL, 5, NULL, 'Mochilon Verona', 'Amplio, versátil y sofisticado', 'Un mochilón versátil y con mucha presencia, ideal para quienes buscan comodidad, amplitud y un estilo artesanal\r\nMedidas 40cm de alto aproximadamente \r\nCuenta con corredera, forro y bolsillos en su interior para mayor comodidad.', 230000.00, '/uploads/productos/129ee39ea54da230c1fb7877d4f60995.webp', 1, '2026-10-26 12:19:01', '2026-10-26 12:22:27'),
(46, NULL, 6, NULL, 'Sobre Wayuu Tierra Exótica', 'Ideal para mujeres que buscan accesorios únicos, con esencia artesanal y un estilo que no pasa desapercibido.', 'Una pieza artesanal que celebra la riqueza de los tonos naturales con una combinación exquisita de naranja, verde y matices tierra. Su diseño auténtico y su armonía cromática le aportan carácter, elegancia y distinción a cualquier look. ', 65000.00, '/uploads/productos/47063333bcb711978c06d7887d69a138.webp', 1, '2026-10-26 12:27:35', '2026-10-26 12:27:58'),
(47, NULL, 6, NULL, 'Sobre Wayuu Encanto Tropical', 'Una pieza artesanal llena de vida y personalidad, donde el amarillo, el naranja, el verde y el fucsia se fusionan en una combinación vibrante y cautivadora.', 'Su explosión de color lo convierte en el complemento perfecto para realzar tus looks con autenticidad, alegría y un estilo único. Ideal para mujeres que aman los accesorios exclusivos y desean destacar con elegancia y esencia artesanal.', 65000.00, '/uploads/productos/4d2a8828a8a04bee514056317919c498.jpg', 1, '2026-10-26 12:31:06', '2026-10-26 12:32:49'),
(48, NULL, 6, NULL, 'Sobre Wayuu Armonía Exótica', 'Una pieza artesanal que destaca por su fascinante combinación de colores', 'Un accesorio único que aporta un toque vibrante y sofisticado a tus looks, ideal para mujeres que aman los detalles auténticos y el encanto de la artesanía Wayuu', 65000.00, '/uploads/productos/7899224ea903062337044a280ede60a8.webp', 1, '2026-10-26 12:39:19', '2026-10-26 12:39:19'),
(49, NULL, 4, 'Mini', 'Mochila Mini Raíces Wayuu', 'La belleza de lo sencillo se hace presente en esta delicada mochila Wayuu mini, con una elegante base blanco hueso y detalles de flechas en tono kaki que aportan un contraste sutil y lleno de personalidad.', 'Su diseño tradicional y atemporal la convierte en el complemento ideal para quienes aman los accesorios artesanales, versátiles y con esencia auténtica. Pequeña en tamaño, encantadora en estilo, perfecta para darle un toque especial a tus looks cotidianos.', 37000.00, '/uploads/productos/348d0378523079ec51e19b7f96e8d7a3.webp', 1, '2026-10-26 12:52:31', '2026-10-26 12:58:02'),
(50, NULL, 4, 'Mediana', 'Mochila Ancestral mediana', 'Encantadora  en estilo, perfecta para darle un toque especial a tus looks cotidianos.', 'Su diseño tradicional y atemporal la convierte en el complemento ideal para quienes aman los accesorios artesanales, versátiles y con esencia auténtica. \r\nMedidas 20 -21cm de alto', 50000.00, '/uploads/productos/cac7c113750ee3e9ef9d63e538f16af8.webp', 1, '2026-10-26 13:02:19', '2026-11-11 00:45:47'),
(51, NULL, 4, 'Mini', 'Mochila Mini Tejido de Autor', 'versátil, artesanal y con esencia auténtica.', 'Su diseño tradicional y atemporal la convierte en el complemento ideal para quienes aman los accesorios artesanales, versátiles y con esencia auténtica. ', 37000.00, '/uploads/productos/d06b9940406934e3fb07b6f1ed5dd888.webp', 1, '2026-10-26 13:06:41', '2026-10-26 13:06:41'),
(52, NULL, 4, 'Mini', 'Mochila Mini Origen', 'La belleza de lo sencillo se hace presente en esta delicada mochila Wayuu mini, con una elegante base blanco hueso y detalles  en tono kaki que aportan un contraste sutil', 'Su diseño tradicional y atemporal la convierte en el complemento ideal para quienes aman los accesorios artesanales, versátiles y con esencia auténtica. ', 37000.00, '/uploads/productos/b05804766985a5a006366486460fef03.webp', 1, '2026-10-26 13:09:46', '2026-10-26 13:10:51'),
(53, NULL, 4, 'Mediana', 'Mochila  Raíces de Ébano', 'Su diseño tradicional y atemporal la convierte en el complemento ideal para realzar tus looks cotidianos con autenticidad y distinción', 'Su diseño de líneas sencillas y pompones clásicos resalta la esencia de la tradición artesanal, convirtiéndola en una pieza versátil, natural y llena de personalidad.\r\n\r\nMedidas 20 cm de alto ', 50000.00, '/uploads/productos/0448d55cc2fa87aa0ebddcb6a28abcbb.webp', 1, '2026-10-26 13:14:26', '2026-11-11 00:54:40'),
(54, NULL, 4, 'Mini', 'Mochila Arabella', 'perfecta para darle un toque especial a tus looks cotidianos.', 'La tradición artesanal se viste de elegancia en esta delicada mochila Wayuu mini', 50000.00, '/uploads/productos/9880ab246dc33737c568bfe1ed72d7a3.webp', 1, '2026-10-26 13:19:18', '2026-10-26 13:20:04'),
(55, NULL, 1, 'Mediana', 'Mochila Gold imperial', 'Elegancia y tradición combinada en una pieza.', 'Nuestra mochila mediana recamada Gold en tonos beigs  y dorado, con perlas y hermosos pompones, complementa ese toque especial que transforma cualquier look.', 130000.00, '/uploads/productos/21dc3604487daa03771f0c7c6a198282.webp', 1, '2026-10-26 17:32:54', '2026-10-26 17:32:54'),
(56, NULL, 1, 'Mini', 'Mochila Esmeralda', 'Un diseño especial que celebra la belleza de los detalles y el valor de lo hecho a mano', 'Una pieza que conquista por su encanto y distinción. Su esencia artesanal se fusiona con una estética sofisticada, creando una mochila ideal para mujeres que buscan accesorios únicos, capaces de transformar cualquier look con un toque de elegancia y personalidad.\r\nMedidas aproximadas 16-17 cm ', 90000.00, '/uploads/productos/cfcf320d48f45e80defb30574966eb37.webp', 1, '2026-10-26 17:38:21', '2026-10-26 17:41:36'),
(57, NULL, 1, 'Mini', 'Mochila rosa', 'Una mochila que enamora por sus detalles y transforma cualquier outfit en una expresión de estilo, delicadeza y personalidad.', 'La delicadeza del rosa y la elegancia del blanco hueso se fusionan en una pieza encantadora, elaborada artesanalmente y realzada con un delicado recamado de lentejuelas que aporta destellos sutiles y un toque de distinción.\r\nColor: Blanco hueso con recamado rosa y pompón blanco.\r\nMedidas 16-17 cm de alto ', 90000.00, '/uploads/productos/72fd4212abae72d1f69be49d103a437f.webp', 1, '2026-10-26 18:09:41', '2026-10-26 18:09:41'),
(58, NULL, 7, NULL, 'Mochila Élysée | Elegancia artesanal', 'Elaborada artesanalmente por manos Wayuu, cada detalle resalta la belleza de la tradición y el encanto de los diseños exclusivos.', 'Una pieza que cautiva por su elegancia y delicadeza. Su hermosa base en tono dorado se complementa con delicadas flores en color burdeos, creando una combinación sofisticada, femenina y llena de distinción.', 120000.00, '/uploads/productos/207be149512b91e471c4f677b4a1f9a4.webp', 1, '2026-10-26 19:30:57', '2026-10-27 00:32:07'),
(59, NULL, 7, NULL, 'Mochila Reina del desierto', 'Su diseño exclusivo la convierte en el complemento perfecto para elevar tus outfits y añadir un toque de lujo artesanal a cualquier ocasión\\.', 'Una joya artesanal que evoca la elegancia y la magia del desierto. Esta delicada mochila Wayuu, en tamaño mini, destaca por sus hermosos bordados en hilos dorados y su exquisita decoración en mostacillas doradas, que aportan luz, distinción y un encanto único a cada detalle.', 180000.00, '/uploads/productos/28646e76b9adc6e74602079d8a2da2e9.webp', 1, '2026-10-27 00:35:50', '2026-10-27 00:35:50'),
(60, NULL, 7, NULL, 'Bolso cilindro Rosé Impérial', 'Una pieza única, ideal para quienes aman los accesorios diferentes, femeninos y llenos de personalidad.', 'Un diseño exclusivo que combina la delicadeza de los tonos palo de rosa con sutiles matices dorados, creando una pieza de encanto y sofisticación. Este bolso tipo cilindro, estilo baguette, destaca por su recamado en tela jacquard, cuya textura y riqueza visual aportan un acabado distinguido, complementado con delicados pompones en tono caqui que realzan su esencia artesanal.', 130000.00, '/uploads/productos/d55c2c819c0209b3ead27503fedc73da.webp', 1, '2026-10-27 00:41:02', '2026-10-27 00:41:02'),
(61, NULL, 7, NULL, 'Baguette Or Impérial', 'Una pieza única, ideal para quienes aman los accesorios diferentes, femeninos y llenos de personalidad.', 'Un diseño exclusivo que combina la delicadeza. Este bolso tipo cilindro, estilo baguette, destaca por su recamado en tela jacquard, cuya textura y riqueza visual aportan un acabado distinguido, complementado con delicados pompones en tono caqui que realzan su esencia artesanal.', 130000.00, '/uploads/productos/4783d7053376932e3dc24f108694a0bf.webp', 1, '2026-10-27 00:45:02', '2026-10-27 00:45:02'),
(62, NULL, 2, 'Mini', 'Mochila Noir Impérial', 'Su diseño versátil permite llevarla de dos formas, convirtiéndola en el complemento ideal para realzar tus outfits con un toque de distinción, feminidad y lujo artesanal.', 'La elegancia del negro se fusiona con el encanto del dorado en esta exclusiva mochila Wayuu mini doble uso. Sus \r\ndelicadas flores elaboradas con lentejuelas doradas aportan un brillo exquisito, mientras que los detalles en perlas negras y doradas crean una combinación sofisticada y llena de personalidad\r\n*Forro y bolsillo en su interior \r\n* Manigueta en perlas \r\n*Asa tradicional removible \r\nMedidas 15-16 cm de alto ', 110000.00, '/uploads/productos/100348cf90d5072d5c9a2b1ff3ed614a.webp', 1, '2026-10-27 00:51:36', '2026-10-27 00:53:31'),
(63, NULL, 2, 'Mini', 'Mochila Éclat Kaki', 'Su diseño versátil permite llevarla de dos formas, adaptándose a diferentes estilos y ocasiones. Ideal para quienes buscan un accesorio diferente, refinado y con ese toque de brillo que transforma cualquier outfit.', 'Una expresión de elegancia y distinción en un diseño que enamora por su delicadeza. Esta mochila Wayuu mini doble uso combina la sofisticación del tono caqui con el brillo sutil de sus lentejuelas, creando una pieza exclusiva que destaca por su encanto.', 110000.00, '/uploads/productos/114e729f5a84cb1d2a52758237228392.webp', 1, '2026-10-27 00:56:58', '2026-10-27 00:56:58'),
(64, NULL, 3, 'Mini', 'Mochila Noir Élégance', 'Su tamaño mini aporta delicadeza, mientras que su combinación de tonos crea un contraste elegante y cautivador, perfecto para elevar tus looks de día o de noche\\.', 'Una pieza que redefine la sofisticación con la combinación atemporal del negro y el brillo distinguido del plateado\\. Esta mochila Wayuu mini contemporánea destaca por su diseño moderno y su esencia exclusiva, ideal para mujeres que aman los accesorios con carácter, estilo y personalidad\\.', 90000.00, '/uploads/productos/2ddb4f87c95e6a2203f52f9e17fa4d5a.webp', 1, '2026-10-27 01:00:16', '2026-10-27 01:00:16'),
(65, NULL, 3, 'Mini', 'Mochila Oasis Doré', 'Su diseño cautiva por la riqueza de sus detalles y la armonía de sus colores, convirtiéndola en un accesorio especial para quienes buscan piezas auténticas, diferentes y con carácter.', 'Una pieza artesanal que evoca la magia del desierto y la belleza de sus contrastes. Esta mochila Wayuu destaca por su combinación de tonos dorados y matices beige, realzados por delicados acentos turquesa que aportan un toque distintivo y lleno de personalidad.', 90000.00, '/uploads/productos/a35995f3324ef5e5e7e7bb429880d503.webp', 1, '2026-10-27 01:04:49', '2026-10-27 01:04:49'),
(66, NULL, 3, 'Mini', 'Mochila Áurea Blossom', 'Ideal para complementar tus looks con un toque de distinción y añadir ese detalle especial que transforma un outfit en una expresión de estilo propio.', 'Una creación artesanal donde la calidez del dorado se encuentra con la delicadeza de los tonos rosa, dando vida a una mochila Wayuu de encanto excepcional. Su combinación cromática aporta luminosidad, feminidad y sofisticación, convirtiéndola en un accesorio que cautiva por su belleza ', 90000.00, '/uploads/productos/dad4faca913cfda5a95c5352b304fa5a.webp', 1, '2026-10-27 01:07:30', '2026-10-27 01:07:30'),
(67, NULL, 3, 'Mini', 'Mochila Aurea Terracota', 'La belleza de los tonos tierra se convierte en protagonista de esta exclusiva mochila Wayuu, una pieza artesanal que cautiva por su calidez, armonía y elegancia natural.', 'Su combinación de matices cálidos evoca la esencia de la tierra y la riqueza de los paisajes desérticos, creando un diseño versátil y sofisticado que complementa tus outfits con un encanto auténtico y atemporal. ', 90000.00, '/uploads/productos/bec3d40522db2162706072420732100e.webp', 1, '2026-10-27 01:10:26', '2026-10-27 01:10:26'),
(68, NULL, 3, 'Mediana', 'Mochila Florielle', 'Un diseño femenino y exclusivo, ideal para iluminar tus outfits con la dulzura de los tonos pastel y convertir cada detalle en una expresión de estilo.', 'La delicadeza de la primavera cobra vida en esta encantadora mochila Wayuu, una creación artesanal que enamora con su base blanco hueso, adornada con hermosas flores en 3D. una primavera de ensueño hecha arte.', 140000.00, '/uploads/productos/00264cfbe6d50b8aa8e95c86b23b6c5c.webp', 1, '2026-10-27 01:17:36', '2026-10-27 01:18:52'),
(71, NULL, 1, 'Mediana', 'Mochila Oro de la Guajira', 'Sus pompones largos en tono beige, adornados con delicadas perlas doradas, crean un acabado sofisticado y lleno de movimiento, convirtiéndola en una mochila única, ideal para elevar tus looks y destacar con un estilo auténtico y refinado.', 'Una pieza que deslumbra por su elegancia y riqueza en cada detalle. Elaborada artesanalmente en una delicada base beige champaña, luce un exquisito recamado con aplicaciones brillantes, detalles dorados y perlas que aportan luminosidad y distinción a su diseño.', 140000.00, '/uploads/productos/47508ff9af94241fe935643c603cabd6.webp', 1, '2026-10-28 00:27:42', '2026-10-28 00:27:42'),
(72, NULL, 1, 'Mediana', 'Mochila Perla de Oro', 'Sus pompones largos en tono blanco hueso, adornados con delicadas perlas doradas, crean un acabado sofisticado y lleno de movimiento, convirtiéndola en una mochila única, ideal para elevar tus looks y destacar con un estilo auténtico y refinado.', 'Una pieza que deslumbra por su elegancia y riqueza en cada detalle. Elaborada artesanalmente en una delicada base beige champaña, luce un exquisito recamado con detalles dorados y perlas que aportan luminosidad y distinción a su diseño.', 130000.00, '/uploads/productos/a7c43ead74966f1364e95af523f3c191.webp', 1, '2026-10-28 00:31:05', '2026-10-28 00:31:05'),
(73, NULL, 1, NULL, 'Mochila  Isabella Rosé', 'Su diseño combina la belleza de los detalles artesanales con una paleta de tonos suaves y sofisticados, creando una pieza exclusiva que transforma cualquier outfit en una expresión de estilo y distinción.', 'Su diseño combina la belleza de los detalles artesanales con una paleta de tonos suaves y sofisticados, creando una pieza exclusiva que transforma cualquier outfit en una expresión de estilo y distinción.\r\nDetalles que enamoran:\r\n* Base en tono blanco hueso.\r\n* Recamado artesanal con flores 3D en color palo de rosa.\r\n* Diseño floral con volumen y delicados acabados.\r\n* Combinación de tonos románticos, elegantes y atemporales.\r\n* Inspiración artesanal Wayuu con un estilo femenino y exclusivo.', 140000.00, '/uploads/productos/52ec33779ae66fe9e1ad7af1458ea54c.webp', 1, '2026-10-28 00:35:43', '2026-10-28 00:35:43'),
(74, NULL, 1, 'Mini', 'Mochila Magnolia Dorée', 'Su diseño combina la riqueza de los detalles artesanales con una estética sofisticada y luminosa, convirtiéndola en el complemento perfecto para realzar tus outfits con un toque de distinción.', 'Una pieza que cautiva con su hermoso tono dorado y delicadas flores tridimensionales que aportan textura, volumen y un encanto femenino irresistible.', 95000.00, '/uploads/productos/a6c36f4d685f281a5bea1474984694e0.jpg', 1, '2026-10-28 00:39:52', '2026-10-28 00:39:52'),
(75, NULL, 3, 'Mini', 'Mochila JARDÍN IMPERIAL', 'Jardín Imperial: no es simplemente una mochila, es esa pieza especial que transforma un outfit y expresa tu estilo sin necesidad de decir una palabra. Para mujeres que no quieren llevar lo mismo que todas.', 'Cada flor realza el encanto de esta mochila, logrando una composición llena de personalidad, delicadeza y sofisticación. Su diseño exclusivo fusiona la esencia artesanal Wayuu con un estilo femenino y contemporáneo, ideal para quienes buscan accesorios diferentes, con carácter y un encanto difícil de encontrar.', 110000.00, '/uploads/productos/25c378e058c709d923f66ce73a166928.webp', 1, '2026-10-28 00:44:20', '2026-10-28 00:44:20'),
(77, NULL, 4, 'Grande', 'Mochila Legado Wayuu — tradición artesanal', 'Diseñada para quienes aman los accesorios con personalidad y un estilo que no pasa desapercibido.', 'Su propuesta vibrante y sus detalles distintivos la convierten en el complemento ideal para elevar tus outfits, aportar un toque original a tu estilo y expresar tu personalidad en cada ocasión.', 120000.00, '/uploads/productos/01c24d9cfbf0873cad28a0dea36fd75e.webp', 1, '2026-10-28 01:05:45', '2026-10-28 01:05:45'),
(78, NULL, 1, 'Mini', 'Mochila perla rosa mini', 'La delicadeza hecha arte. Una mochila que enamora con su elegante base en blanco hueso.', 'Su diseño combina la belleza de los detalles artesanales con una paleta de tonos suaves y sofisticados, creando una pieza exclusiva que transforma cualquier outfit en una expresión de estilo y distinción.', 90000.00, '/uploads/productos/341a1d7912a0148dafbfa892e27339d5.webp', 1, '2026-10-28 01:07:55', '2026-11-21 01:49:10'),
(79, NULL, 1, NULL, 'Terra Imperial', 'Diseño exclusivo y atemporal', 'Una pieza que cautiva por su elegancia y distinción. Su cálida tonalidad ladrillo se complementa con delicadas flores en relieve beige y dorado, creando una combinación sofisticada y llena de personalidad\r\nDetalles\r\nTamaño grande.\r\nAlto aproximado: 27–28 cm.\r\nRecamado floral en relieve.\r\nBorlas decorativas ', 190000.00, '/uploads/productos/80e778edae4a89f485aa86bbd8bb2297.webp', 1, '2026-11-10 22:55:17', '2026-11-10 22:55:38'),
(80, NULL, 3, 'Mini', 'Mochila ALTHEA', 'Una pieza exclusiva que combina delicadeza y luminosidad, ideal para quienes encuentran en los pequeños detalles la esencia de un estilo distinguido.', 'Una pieza que cautiva por su elegancia sutil y su esencia contemporánea. Su diseño exclusivo combina delicadeza, brillo y sofisticación, creando el equilibrio perfecto entre modernidad y distinción.\r\nDetalles:\r\nBase en tono beige.\r\nDecoración con aplicaciones de lentejuelas doradas.\r\nAcabados delicados y exclusivos.\r\nEstilo contemporáneo y minimalista.\r\nMedidas: 15 a 17 cm de alto.', 90000.00, '/uploads/productos/c067a91701c76409851775bcaf300fde.webp', 1, '2026-11-10 23:24:26', '2026-11-10 23:25:37'),
(81, NULL, 3, 'Mini', 'Mochila ZAFIRA', 'Una pieza exclusiva que destaca por su elegancia.', 'Una pieza de diseño exclusivo que transforma los detalles en elegancia. Su propuesta contemporánea combina texturas, destellos y delicados acabados, creando un accesorio lleno de personalidad y distinción.\r\nDetalles:\r\nDiseño contemporáneo exclusivo.\r\nAplicaciones decorativas en lentejuelas.\r\nDetalle de lazo ornamental.\r\nCombinación de tonos beige y dorado.\r\nMedidas: 15 a 17 cm de alto.', 90000.00, '/uploads/productos/6a3e1208e86dd1122a21c69be49679cb.webp', 1, '2026-11-10 23:28:51', '2026-11-10 23:28:51'),
(82, NULL, 2, NULL, 'Mochila NOIRÉ', 'Elegancia contemporánea en una pieza versátil, con detalles brillantes que realzan su diseño exclusivo.', 'Una propuesta sofisticada que combina versatilidad y distinción. Su diseño de inspiración contemporánea doble uso  aporta un toque de elegancia y personalidad, ideal para complementar looks con un estilo moderno y auténtico.\r\n\r\nDetalles:\r\n\r\n* Diseño mini doble uso.\r\n15-16 cm de alto \r\n* Base en color negro.\r\n* Decoración con aplicaciones de canutillos.\r\n* Diseño versátil y sofisticado.', 110000.00, '/uploads/productos/a6d3dedadac80f4f2201173248d3f51a.jpg', 1, '2026-11-10 23:37:27', '2026-11-10 23:37:27'),
(83, NULL, NULL, NULL, 'Mochila DORÉA', 'Una pieza de inspiración bohemia y sofisticada, donde los detalles artesanales y el movimiento se convierten en protagonistas.', 'Elegancia, movimiento y distinción en un diseño lleno de personalidad. Una pieza exclusiva que combina delicados detalles de recamado con flecos ornamentales, creando una propuesta sofisticada y de gran encanto.\r\nDetalles:\r\n\r\n* Base en tono kaki.\r\n* Recamado artesanal con detalles dorados\r\n* Aplicaciones decorativas con perlas.\r\n* Flecos dorados.\r\n* Diseño estilo bailarina.', 110000.00, '/uploads/productos/8aa51e8b59c2590c6acfb7b36830dd1e.webp', 1, '2026-11-10 23:41:10', '2026-11-10 23:41:10'),
(84, NULL, 3, 'Mediana', 'Mochila Leonor', 'Una pieza de diseño exclusivo que transforma los detalles en elegancia.', 'Una pieza de diseño exclusivo que transforma los detalles en elegancia. Su propuesta contemporánea combina texturas, destellos y delicados acabados, creando un accesorio lleno de personalidad y distinción.\r\nDetalles:\r\nDiseño contemporáneo exclusivo.\r\nAplicaciones decorativas en lentejuelas.\r\nDetalle de lazo ornamental.\r\nCombinación de tonos beige y dorado.\r\nMedidas: 21-23 cm de alto.', 140000.00, '/uploads/productos/a61b166fffb8bdb5d0de52790499a238.jpg', 1, '2026-11-11 00:22:54', '2026-11-11 00:25:21'),
(85, NULL, 3, 'Mediana', 'Mochila SILVER BLOOM', 'Elegancia contemporánea en una combinación de tonos que destaca por su sofisticación y distinción.', 'Un diseño exclusivo que fusiona la sobriedad del negro con delicados destellos plateados. Sus detalles florales aportan textura, brillo y personalidad, creando una pieza sofisticada y versátil, ideal para complementar looks con un toque de elegancia contemporánea.\r\n\r\nTamaño: Mediano\r\nMedidas: 21–23 cm de alto.\r\nDetalles: Base negra, decoración en lentejuelas plateadas y flores en combinación de negro y plata.', 140000.00, '/uploads/productos/cc81b1252f61cac7c67fc1bade8a0649.jpg', 1, '2026-11-11 00:28:15', '2026-11-11 00:28:15'),
(86, NULL, 4, NULL, 'Esencia Tierra', 'Un diseño que celebra la belleza de lo artesanal a través de una combinación de tonos tierra, naturales y atemporales.', 'Mochila tradicional de inspiración Wayuu, elaborada con una armoniosa combinación de tonos café, beige y blanco hueso. Su diseño de líneas sencillas y pompones clásicos resalta la esencia de la tradición artesanal, convirtiéndola en una pieza versátil, natural y llena de personalidad.\r\nMedidas y detalles\r\nTamaño: Mediana.\r\nAlto: 20 a 21 cm aproximadamente.\r\nDiseño: Tradicional.\r\nColores: Café, beige y blanco hueso.\r\nAcabados: Pompones sencillos.\r\nEstilo: Natural, artesanal y atemporal.', 50000.00, '/uploads/productos/d1c696874d17ccebddf11c3d40be857e.webp', 1, '2026-11-11 00:53:36', '2026-11-11 00:53:36'),
(87, NULL, 4, 'Mediana', 'Esencia Monocromática', 'La elegancia de lo clásico en una combinación de tonos que nunca pasa de moda. Un diseño artesanal, versátil y atemporal que aporta personalidad y distinción.', 'Mochila tradicional de inspiración Wayuu, elaborada en una sofisticada combinación de negro y blanco. Su diseño sencillo y armonioso, acompañado de pompones clásicos, resalta la belleza de la tradición artesanal con un contraste moderno y elegante y sencillo.', 50000.00, '/uploads/productos/a7acd3115d87ec2b5052812a8db95efb.webp', 1, '2026-11-11 00:56:59', '2026-11-11 00:56:59'),
(88, NULL, 1, 'Mini', 'Mochila mini Perlas de Nácar', 'Delicada y sofisticada, esta mochila en tono blanco hueso destaca por su elegante recamado floral en blanco, acompañado de delicadas perlas blancas que aportan luz y textura a su diseño.', 'Sus pompones complementan la pieza con un toque femenino y encantador. Descripción *Medidas aproximadas: 16-17 cm de altura. *Diseño: Mini\r\n*Color base: Blanco hueso *Detalles: Perlas blancas, recamado bordado floral y pompones.', 90000.00, '/uploads/productos/6c821dca8dd42a97afe653c4f64c5403.webp', 1, '2026-11-21 01:44:41', '2026-11-21 01:44:53'),
(89, NULL, 8, NULL, 'DIVINE GOLD', 'Elegancia que cautiva, detalles que deslumbran. Una pieza creada para brillar con distinción.', 'Divine Gold es una expresión de sofisticación y encanto. Su diseño de inspiración contemporánea combina delicados destellos dorados con acabados cuidadosamente elaborados, creando una pieza versátil y llena de personalidad. Su diseño de doble uso permite llevarla con su asa corta adornada con piedras de Murano o con su elegante cadena dorada removible, adaptándose a diferentes ocasiones y estilos.\r\n\r\nDetalles y especificaciones:\r\n\r\n* Tamaño: Mini.\r\n* Medidas: 15–17 cm de alto.\r\n* Color base: Blanco hueso.\r\n* Decoración: Lentejuelas en tono dorado suave.\r\n* Cierre: Broche.\r\n* Asa corta con detalles de piedras de Murano.\r\n* Cadena dorada removible.\r\n* Diseño de doble uso.', 120000.00, '/uploads/productos/7da359c1e374b485f67b1a7b7e6679c2.jpg', 1, '2026-12-13 15:35:20', '2026-12-13 17:45:29'),
(90, NULL, 8, NULL, 'BALLERINA PERLÉE', 'Movimiento, delicadeza y sofisticación en una creación artesanal que cautiva por su elegancia.', 'Ballerina Perlée es una pieza que celebra la belleza del movimiento y el arte de los detalles\\. Su diseño se distingue por una delicada composición de flecos que aportan fluidez y dinamismo a cada movimiento, creando un efecto lleno de gracia y personalidad\\. Los detalles de perlas que enmarcan sus bordes y adornan su asa, completamente elaborada a mano, complementan esta creación con un acabado refinado y femenino\\. Una pieza de elegancia atemporal, diseñada para destacar en ocasiones especiales\\.\r\n\r\n**Detalles y especificaciones:**\r\n\r\n- Color base: Kaki\r\n- Diseño: Inspiración bailarina\r\n- Acabado exterior: Flecos en toda la superficie\r\n- Detalles decorativos: Perlas en los bordes superiores\r\n- Asa: Elaborada artesanalmente con perlas\r\n- Cierre: Broche\r\n- Interior: Completamente forrado\r\n- Detalles interiores en cuero\r\n- Uso: Un solo uso, con asa corta', 190000.00, '/uploads/productos/34fa47b37a1a21aa94b9c319ebf34509.jpg', 1, '2026-12-13 15:42:40', '2026-12-13 17:45:08'),
(91, NULL, 8, NULL, 'NOIR IMPÉRIAL', 'El encanto del negro y la sofisticación del dorado se fusionan en una creación artesanal de elegancia extraordinaria.', 'Noir Impérial es una pieza que cautiva por su carácter y distinción\\. Su diseño combina el encanto profundo del negro con delicadas aplicaciones florales en lentejuelas doradas, creando un contraste sofisticado y lleno de personalidad\\. Los detalles de perlas negras y doradas, cuidadosamente integrados en su recamado artesanal, realzan cada acabado y convierten esta creación en una expresión de elegancia y glamour\\. Una pieza pensada para destacar y acompañar ocasiones especiales con un estilo inolvidable\\.\r\n\r\n**Detalles y especificaciones:**\r\n\r\n- Color base: Negro\r\n- Decoración: Lentejuelas\r\n- Aplicaciones florales: Flores elaboradas con lentejuelas doradas\r\n- Recamado artesanal: Detalles en perlas negras y doradas\r\n- Asa: Larga\r\n- Acabado: Pompones decorativos\r\n- Uso: Un solo uso', 99000.00, '/uploads/productos/301f5f64bd366a4d1a5ec23c918c4b52.jpg', 1, '2026-12-13 15:48:49', '2026-12-13 17:44:21'),
(92, NULL, 8, NULL, 'FLORENCE ROYALE', 'La delicadeza de las formas florales y la belleza del trabajo artesanal se unen en una creación de elegancia excepcional\\.', 'Florence Royale es una expresión de sofisticación y belleza natural. Su diseño destaca por sus imponentes aplicaciones florales en alto relieve, cuidadosamente dispuestas en la parte superior, creando un delicado juego de volúmenes y tonalidades que aporta profundidad y personalidad a la pieza. Su asa, elaborada completamente a mano con piedras de Murano, añade un toque de distinción y exclusividad. Una creación que celebra el arte de los detalles y la elegancia en cada acabado.\r\n\r\nDetalles y especificaciones:\r\n\r\n• Color base: Kaki.\r\n• Aplicaciones: Flores de gran formato en alto relieve.\r\n• Tonalidades decorativas: Kaki suave y beige.\r\n• Asa: Elaborada artesanalmente con piedras de Murano.\r\n• Diseño: Doble uso.\r\n• Estilo: Floral y sofisticado.\r\n•Tamaño Mini. 16-17 cm de altura.', 120000.00, '/uploads/productos/dc2434b87ff7ae3a571720935ca27d8f.jpg', 1, '2026-12-13 15:54:34', '2026-12-13 16:23:07'),
(93, NULL, 8, NULL, 'OPHÉLIA', 'La delicadeza de las formas florales y la belleza del trabajo artesanal se unen en una creación de elegancia excepcional.', 'Florence Royale es una expresión de sofisticación y belleza natural. Su diseño destaca por sus imponentes aplicaciones florales en alto relieve, cuidadosamente dispuestas en la parte superior, creando un delicado juego de volúmenes y tonalidades que aporta profundidad y personalidad a la pieza. Su asa, elaborada completamente a mano con piedras de Murano, añade un toque de distinción y exclusividad. Una creación que celebra el arte de los detalles y la elegancia en cada acabado.\r\n\r\nDetalles y especificaciones:\r\n\r\n* Color base: Blanco marfil \r\n* Aplicaciones: Flores de gran formato en alto relieve.\r\n* Tonalidades decorativas: blanco\r\n* Asa: Elaborada artesanalmente con perlas.\r\n* Diseño: Doble uso.\r\n* Estilo: Floral y sofisticado.', 120000.00, '/uploads/productos/17830cccda4e232f1b16877fd9234cde.webp', 1, '2026-12-13 16:01:11', '2026-12-13 16:18:24'),
(94, NULL, 8, NULL, 'ISADORA', 'Una combinación sublime de destellos y delicadeza artesanal que convierte cada detalle en una expresión de elegancia.', 'Isadora es una creación que celebra la sofisticación y el encanto de los detalles. Su base en tono blanco hueso se complementa con delicadas aplicaciones de canutillos y lentejuelas en tonalidades doradas y blancas, creando un juego de reflejos sutiles y armoniosos. Su asa, elaborada artesanalmente con perlas, aporta un acabado refinado y femenino que realza la belleza de esta pieza. Una creación pensada para acompañar ocasiones especiales con distinción y personalidad.\r\n\r\nDetalles y especificaciones:\r\n\r\n* Tamaño: Mediano.\r\n* Medidas: 20–22 cm de alto.\r\n* Color base: Blanco hueso.\r\n* Decoración: Canutillos y lentejuelas.\r\n* Tonalidades decorativas: Dorado y blanco.\r\n* Asa: Elaborada artesanalmente con perlas.\r\n*Doble uso.\r\n* Estilo: Elegante y sofisticado.', 150000.00, '/uploads/productos/a29f6632418be37caccf092f7a0ef922.jpg', 1, '2026-12-13 16:06:20', '2026-12-13 16:15:36'),
(95, NULL, 8, NULL, 'TALIANA', 'La belleza de los tonos naturales y la delicadeza de los detalles se encuentran en una creación de encanto sutil y elegancia contemporánea.', 'Almara es una expresión de sofisticación en su versión más delicada. Su diseño destaca por la armonía de sus tonos beige y tierra, complementados con un asa decorada con lentejuelas en tonalidades café y kaki. Sus dos pompones decorativos, realzados con delicadas piedras de Murano, aportan un detalle artesanal lleno de personalidad. Una creación que demuestra que la elegancia también se encuentra en la sutileza y en la belleza de los pequeños detalles.\r\n\r\n* Tamaño: Mini.\r\n* Color base: Beige.\r\n* Asa: Decorada con lentejuelas en tonos café y kaki.\r\n* Acabados: Doble pompón decorativo.\r\n* Detalles ornamentales: Piedras de Murano en los pompones.\r\n* Diseño: Un solo uso.\r\n* Estilo: Minimalista y sofisticado.', 99000.00, '/uploads/productos/7c19644b1ec2f61d0cb7331392f46563.webp', 1, '2026-12-13 16:12:42', '2026-12-13 16:12:42'),
(96, NULL, 8, NULL, 'AMARANTH', 'es una creación que celebra la elegancia en cada detalle. Su profundo tono vino tinto aporta carácter y distinción, mientras que sus sutiles destellos plateados crean un delicado efecto luminoso que realza su belleza.', 'Elaborada artesanalmente, incorpora un práctico sistema de doble cordón, delicados detalles decorativos en murano y un asa corta cuidadosamente decorada, que aporta un acabado exclusivo y sofisticado.\r\nSu diseño combina tradición artesanal y estética contemporánea, convirtiéndola en una pieza especial para quienes buscan accesorios con personalidad, elegancia y un toque de magia.\r\nDetalles de la pieza\r\nColor: Vino tinto.\r\nTejido: Elaboración artesanal.\r\nCierre: Sistema de doble cordón.\r\nDecoración: Detalles en murano.\r\nAcabados: Sutiles destellos plateados.\r\nAsa: Corta, decorada artesanalmente.\r\nEstilo: Elegante, sofisticado y moderno.\r\nTamaño mini 16-17 cm de altura \r\nColección: Golden Magic.', 110000.00, '/uploads/productos/eaa5734a25bd5ea0cad666b4af108ddd.jpg', 1, '2026-12-13 16:53:23', '2026-12-13 17:44:42'),
(97, NULL, 8, NULL, 'BELLATRIX', 'Elegancia en negro con destellos de luz. Una pieza de diseño doble uso, realzada con recamado artesanal y delicados detalles de perlas negras.', '\r\nUna pieza que celebra la elegancia del negro en su máxima expresión. Su diseño combina una base negra con delicados detalles de recamado en lentejuelas y canutillos que aportan destellos sutiles y sofisticados. Su diseño doble uso incorpora un asa corta artesanal de perlas negras, creando un contraste de texturas que realza su carácter exclusivo y contemporáneo.\r\nDetalles:\r\nTamaño mediano.\r\nBase color negro.\r\nRecamado artesanal en lentejuelas y canutillos.\r\nDiseño doble uso.\r\nAsa corta decorada con perlas negras. \r\nDoble uso.\r\nAcabados de inspiración elegante y sofisticada.', 150000.00, '/uploads/productos/cbd67db9b7b22561e5662ea8e0563ff3.jpg', 1, '2026-12-13 17:50:14', '2026-12-13 17:50:14');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `producto_imagenes`
--

CREATE TABLE `producto_imagenes` (
  `id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL,
  `url` text NOT NULL,
  `orden` smallint(6) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `producto_imagenes`
--

INSERT INTO `producto_imagenes` (`id`, `producto_id`, `url`, `orden`) VALUES
(1, 24, '/uploads/productos/1e74b1d75b9db887166ef935a7e68005.jpeg', 0),
(2, 24, '/uploads/productos/fa53d97180e00228bacb59962d380dfb.jpeg', 1),
(14, 29, '/uploads/productos/2cf9db8ed285ade75bd272ebc137bab9.webp', 0),
(15, 89, '/uploads/productos/15915162c6e05d4e60238798160288a9.jpg', 0);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `resenas`
--

CREATE TABLE `resenas` (
  `id` int(11) NOT NULL,
  `producto_id` int(11) DEFAULT NULL,
  `nombre` varchar(80) NOT NULL,
  `ciudad` varchar(80) DEFAULT NULL,
  `calificacion` tinyint(4) NOT NULL,
  `comentario` text NOT NULL,
  `visible` tinyint(1) NOT NULL DEFAULT 1,
  `ip_hash` char(64) DEFAULT NULL,
  `creado_en` datetime NOT NULL DEFAULT current_timestamp(),
  `actualizado_en` datetime DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `resenas`
--

INSERT INTO `resenas` (`id`, `producto_id`, `nombre`, `ciudad`, `calificacion`, `comentario`, `visible`, `ip_hash`, `creado_en`, `actualizado_en`) VALUES
(1, NULL, 'Patricia Beltrán', 'Maicao', 5, 'Excelente, me encantaron las mochilas son espectaculares, el diseño, la calidad, los colores!\nMe encantaron, muchas gracias!', 1, NULL, '2026-10-04 21:33:47', NULL),
(2, NULL, 'Keyla Ospino', 'Riohacha', 5, 'Quede enamorada de sus mochilas, son muy elegantes, son muy hermosas 100% recomendadas...', 1, NULL, '2026-10-21 03:20:28', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `username` varchar(60) NOT NULL,
  `email` varchar(120) NOT NULL,
  `password_hash` text NOT NULL,
  `rol` varchar(20) NOT NULL DEFAULT 'admin',
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `creado_en` datetime NOT NULL DEFAULT current_timestamp(),
  `actualizado_en` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `username`, `email`, `password_hash`, `rol`, `activo`, `creado_en`, `actualizado_en`) VALUES
(1, 'admin', 'admin@guajirabags.com', '$2y$12$6cpO8zh9xLfScLPDRwasEeCwE6JOVfDZgeSnM4kAXCrDc2GpfBQ4i', 'admin', 1, '2026-08-24 20:04:59', '2026-08-25 20:49:11');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_categorias_slug` (`slug`);

--
-- Indices de la tabla `galeria`
--
ALTER TABLE `galeria`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_galeria_activo` (`activo`),
  ADD KEY `idx_galeria_orden` (`orden`),
  ADD KEY `idx_galeria_activo_orden` (`activo`,`orden`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_productos_activo` (`activo`),
  ADD KEY `idx_productos_activo_fecha` (`activo`,`creado_en`),
  ADD KEY `idx_productos_categoria` (`activo`,`categoria_id`,`talla`);

--
-- Indices de la tabla `producto_imagenes`
--
ALTER TABLE `producto_imagenes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_prod_imagenes_prod` (`producto_id`),
  ADD KEY `idx_prodimg_orden` (`producto_id`,`orden`);

--
-- Indices de la tabla `resenas`
--
ALTER TABLE `resenas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_resenas_producto` (`producto_id`,`visible`,`creado_en`),
  ADD KEY `idx_resenas_ip` (`ip_hash`,`producto_id`,`creado_en`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categorias`
--
ALTER TABLE `categorias`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `galeria`
--
ALTER TABLE `galeria`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=98;

--
-- AUTO_INCREMENT de la tabla `producto_imagenes`
--
ALTER TABLE `producto_imagenes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT de la tabla `resenas`
--
ALTER TABLE `resenas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `producto_imagenes`
--
ALTER TABLE `producto_imagenes`
  ADD CONSTRAINT `fk_prodimg_producto` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `resenas`
--
ALTER TABLE `resenas`
  ADD CONSTRAINT `fk_resenas_producto` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
