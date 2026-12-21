# UTOPÍA — Viajes en el tiempo

Lo imposible también se reserva.

## Sobre el proyecto

UTOPÍA es una agencia ficticia de viajes en el tiempo que permite descubrir y reservar experiencias tanto del pasado como del futuro.

El proyecto nace durante la fase de diseño visual en Figma, se desarrolla con HTML y CSS en la PEC4 y se completa añadiendo interactividad con JavaScript en la PEC5.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Remix Icon
- Google Fonts
- Figma
- Git y GitHub
- Vercel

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

También he incorporado animaciones, transiciones y diferentes estados de interacción.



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

Todas las interacciones están organizadas en el archivo externo `js/index.js` y desarrolladas con JavaScript sin utilizar frameworks.
## Responsive y accesibilidad

La web está adaptada a ordenadores, tablets y teléfonos móviles mediante Flexbox, Grid y Media Queries.

Se han utilizado etiquetas semánticas, textos alternativos en las imágenes, etiquetas en los formularios y estados de foco para facilitar la navegación mediante teclado.

Las imágenes están disponibles en formatos AVIF, WebP y PNG.

## Uso de inteligencia artificial

Durante el proyecto he utilizado ChatGPT como herramienta de apoyo para la generación de imágenes, la redacción de contenidos, la implementación de código, la resolución de errores y la revisión del proyecto.

En JavaScript también he consultado a la IA para implementar algunas funcionalidades, como la recuperación de datos mediante URLSearchParams, la impresión del billete mediante window.print() y la copia de enlaces mediante navigator.clipboard.

He integrado y comprobado estas funcionalidades durante el desarrollo del proyecto.

## Validación y pruebas

Se han realizado comprobaciones de HTML y CSS, revisión de enlaces internos, navegación mediante teclado y pruebas visuales en diferentes tamaños de pantalla.

También se ha utilizado Lighthouse para analizar el rendimiento, la accesibilidad y el SEO.

## Publicación

El proyecto está publicado en Vercel:

[Visitar UTOPÍA](https://utopia-cei.vercel.app/)

## Autor

Matteo Dell'Orso

Máster de Programación Web Full Stack — CEI Valencia

PEC3 · Diseño visual  
PEC4 · HTML y CSS  
PEC5 · JavaScript