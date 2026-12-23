# UTOPÍA — Viajes en el tiempo

Lo imposible también se reserva.

## Sobre el proyecto

UTOPÍA es una agencia ficticia de viajes en el tiempo que permite descubrir y reservar experiencias tanto del pasado como del futuro.

El proyecto nace durante la fase de diseño visual en Figma, se desarrolla con HTML y CSS en la PEC4, se completa añadiendo interactividad con JavaScript en la PEC5 y se cierra en el proyecto final con una revisión de optimización, accesibilidad y rendimiento.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Remix Icon
- Google Fonts
- Figma
- Git y GitHub
- Vercel
- Lighthouse

## Estructura del proyecto

El proyecto está compuesto por 31 páginas HTML:

- 1 página de bienvenida.
- 2 páginas principales: Pasado y Futuro.
- 2 catálogos de experiencias.
- 13 páginas de experiencias.
- 13 páginas de confirmación de reserva.

Los archivos CSS están organizados en la carpeta `css`, los recursos visuales en `media` y el código JavaScript en `js`.

## Diseño y desarrollo

He creado dos identidades visuales diferentes para representar el pasado y el futuro, manteniendo una estructura y unos componentes comunes.

Para organizar el CSS he utilizado la metodología BEM y Custom Properties para gestionar los colores, la tipografía, los espacios y otras propiedades reutilizables.

También he incorporado animaciones, transiciones y estados `:hover`, `:active` y `:focus` en los elementos interactivos.

## Funcionalidades JavaScript

Durante la PEC5 he completado los bloques interactivos pendientes de la PEC4:

### Catálogos de experiencias

En `explore-past.html` y `explore-future.html`:

- Buscador que permite encontrar experiencias por su título.
- Filtros por época histórica, destino y tipo de experiencia.
- Actualización de los resultados sin recargar la página.

### Páginas de experiencias

En las 13 páginas de detalle:

- Cálculo automático del precio según el número de participantes.
- Validación del nombre del viajero y de la fecha de salida.

### Billetes temporales

En las 13 páginas de confirmación:

- Actualización de los datos del billete a partir del formulario de reserva.
- Impresión del billete y posibilidad de guardarlo como PDF.
- Copia del enlace del billete para compartirlo.

### Menú móvil

En el proyecto final he añadido un menú para móvil en todas las páginas con cabecera. El botón añade o quita la clase `header--open` en la cabecera y el menú se cierra al pulsar un enlace.

Todas las interacciones están organizadas en el archivo externo `js/index.js`, con funciones con nombre (`toggleMenu`, `closeMenu`, `updatePrice`, `handleDownload`, `handleShare`) y desarrolladas con JavaScript sin utilizar frameworks.

## Mejoras del proyecto final

Para el proyecto final he revisado la web siguiendo los criterios de evaluación:

### Imágenes

- Todas las imágenes tienen como máximo 2000 px y pesan menos de 900 KB.
- Cada imagen está disponible en AVIF, WebP y PNG.
- Las etiquetas `picture` cargan una versión más ligera en móvil mediante el atributo `media`.
- Las imágenes que no aparecen en la primera pantalla usan `loading="lazy"`.
- La imagen principal de Pasado y Futuro usa `fetchpriority="high"` para que se cargue antes.

### HTML

- Todos los enlaces y botones tienen el atributo `title`.
- Los formularios tienen `action` y `method`.
- Cada página tiene un `title` diferente, también las de confirmación de reserva.

### Optimización

- Google Fonts se carga desde el HTML con `preconnect` a los servidores de las fuentes y de Remix Icon.
- El script se carga con `defer`.
- He quitado la animación de entrada del hero de Pasado y Futuro porque retrasaba la carga en móvil.

## Responsive y accesibilidad

La web está adaptada a ordenadores, tablets y teléfonos móviles mediante Flexbox, Grid y Media Queries.

Se han utilizado etiquetas semánticas, textos alternativos en las imágenes, etiquetas en los formularios y estados de foco para facilitar la navegación mediante teclado.

## Uso de inteligencia artificial

Durante el proyecto he utilizado ChatGPT como herramienta de apoyo para la generación de imágenes, la redacción de contenidos, la implementación de código, la resolución de errores y la revisión del proyecto.

En JavaScript también he consultado a la IA para implementar algunas funcionalidades, como la recuperación de datos mediante URLSearchParams, la impresión del billete mediante window.print() y la copia de enlaces mediante navigator.clipboard.

En el proyecto final he utilizado Claude como apoyo para revisar la web con los criterios de evaluación, optimizar las imágenes, aplicar las mejoras de la lista anterior, crear el menú móvil y analizar los resultados de Lighthouse.

He integrado y comprobado estas funcionalidades durante el desarrollo del proyecto.

## Validación y pruebas

Se han realizado comprobaciones de HTML y CSS, revisión de enlaces internos, navegación mediante teclado y pruebas visuales en diferentes tamaños de pantalla y en un teléfono móvil real.

Resultados de Lighthouse en la versión publicada:

| Página | Rendimiento (móvil) | Rendimiento (ordenador) | Accesibilidad | Buenas prácticas | SEO |
|---|---|---|---|---|---|
| Inicio | 99 | 100 | 100 | 100 | 100 |
| Pasado | 92–97 | 97 | 100 | 100 | 100 |
| Futuro | 92–99 | 97 | 100 | 100 | 100 |
| Catálogo del pasado | 94 | 99 | 100 | 100 | 100 |
| Experiencia (Alejandría) | 96 | 99 | 100 | 100 | 100 |

## Publicación

El proyecto está publicado en Vercel:

[Visitar UTOPÍA](https://utopia-cei.vercel.app/)

## Autor

Matteo Dell'Orso
