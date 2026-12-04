# ZUNO PRESTIGE LLC: sitio web

Sitio corporativo de 5 páginas, bilingüe (inglés base + español), hecho en código a medida con Astro (salida estática) y publicado en Netlify (plan gratis). Este repositorio pertenece a ZUNO PRESTIGE LLC; el Prestador lo administra temporalmente hasta la Entrega final.

## Reglas fijas
- Escribir **ZUNO PRESTIGE LLC** siempre en mayúsculas. "ZUNO" solo es válido en frases como "identidad de ZUNO".
- Eslogan oficial: «From Nature to Art». Nunca traducirlo ni cambiarlo.
- Sin WordPress, constructores visuales, plantillas ni plugins de terceros. CSS propio, JavaScript mínimo.
- Sin e-commerce: nada de catálogo, carrito, precios ni pagos.
- Sin rebranding: respetar logotipo, paleta y tipografías de ZUNO cuando las entreguen.
- No guardar en el repo contratos, datos de pago, credenciales ni datos personales. Esto es código que pasa al cliente.
- Contenido bilingüe: todo texto visible vive en `src/i18n/en.json` y `src/i18n/es.json`. Cambiar siempre los dos a la vez. No escribir textos sueltos en los componentes.

## Estructura
- `src/config/site.ts`: datos de la empresa (correo, WhatsApp, Instagram). Valores provisionales marcados con PROVISIONAL.
- `src/i18n/`: textos por idioma y helpers de rutas.
- `src/pages/[lang]/`: las páginas (`index`, `about`, `essence`, `gallery`, `contact`). Rutas `/en/...` y `/es/...`.
- `src/layouts/Base.astro`: head, SEO, hreflang, cabecera y pie.
- `src/styles/global.css`: variables de diseño (paleta provisional) y utilidades.
- `src/components/Photo.astro`: foto provisional. Al llegar las fotos reales, reemplazar su contenido por `<Image />` de `astro:assets`.
- `src/components/Loader.astro`: pantalla de carga (flor animada, nombre y barra de progreso real). Solo en la primera visita de cada sesión (`sessionStorage`, clave `zuno-loaded`), solo con JavaScript, con límite de 8 s y respetando `prefers-reduced-motion`. Su decisión se toma en un script del `<head>` de `Base.astro` para evitar parpadeos.
- `src/components/ScrollDots.astro`: puntos laterales de scroll. Se generan solos a partir de las secciones con `data-dot` dentro de `<main>`; `data-dark` indica fondo oscuro. Al añadir una sección nueva a una página, marcarla con `data-dot`.
- Diseño de referencia: NECTAR (nectarfloraldesigns.com), solo en estructura y estilo editorial (portada fotográfica, bloques foto+frase, galería con visor). No reutilizar sus fotos, textos ni marca.
- Tipografías libres (autohospedadas con fontsource): Cormorant Garamond (títulos) y Jost (texto). Las de NECTAR son comerciales y no se usan.
- Node mínimo: 22.23.4 (requisito de Astro 7).
- `netlify.toml`: build y cabeceras.

## Comandos
- `npm run dev`: servidor local.
- `npm run build`: genera `dist/` (verificar antes de fusionar a `main`).
- `npm run preview`: ver el build.

## Netlify
- Cada deploy cuesta 15 de los 300 créditos mensuales del plan gratis. Agrupar cambios en pocas publicaciones al mes.
- Los videos se incrustan desde una plataforma externa, nunca se alojan aquí.
- `main` = publicado en zunoprestige.com. Trabajar en ramas; Netlify genera vistas previas gratuitas.

## Provisional / pendiente de ZUNO
Logotipo, paleta real, tipografías, textos finales (About Us, Our Essence), fotos y videos, número de WhatsApp, correo e Instagram. Buscar `PROVISIONAL`, `PLACEHOLDER` y `TODO(ZUNO)` para encontrar todo lo que falta.
