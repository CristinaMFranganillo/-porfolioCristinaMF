# Portfolio · Cristina Martínez Franganillo

Frontend UX/UI & Design Systems Engineer. Este repositorio es a la vez mi portfolio y una muestra de cómo programo: Angular 19 con componentes standalone, signals, formularios reactivos y accesibilidad WCAG 2.2 AA.

## Qué incluye

| Ruta | Contenido |
| --- | --- |
| `/` | Portfolio: presentación, casos de estudio (StoryIn primero), cómo trabajo, detalles de interfaz, sobre mí con trayectoria y contacto. Prerenderizada. |
| `/demos/asistente` | **Caso 01.** Asistente IA de planificación: conversación con memoria de contexto («más tarde», «otro centro», «con una doctora»), opciones con porcentaje de ajuste y motivos, panel editable «Lo que he entendido», bloques de citas para grupos con selección de trabajadores, deshacer, valoración de respuestas, historial y reservas temporales con cuenta atrás. |
| `/demos/cobros` | **Caso 02.** Intranet de gestión de cobros (anonimizada): bandeja con filtros en borrador que se aplican al pulsar «Filtrar», marcadores combinables, orden, búsqueda, selección y reasignación múltiple, exportación CSV y paginación; ficha de expediente con barra de acciones, indicadores, siete pestañas y modales validados (actuación con adjunto, aplazamiento, compromiso de pago, reasignar, cerrar…); importación de ingresos diarios, asignación de facturas sin cliente e índice de recaptación con columna, cabecera de dos niveles y totales fijos. |
| `/demos/design-system` | **Caso 03.** Design system multiempresa: tokens semánticos, varias marcas, tema claro y oscuro, densidad y contraste WCAG comprobado en vivo. |
| `/casos/storyin` | Caso de estudio de StoryIn, proyecto personal construido en público. Prerenderizado. |
| `/demos/web-publica` | Web corporativa: catálogo de áreas filtrable y presupuesto en tres pasos con validación y resumen. |
| `/responsive/:demo` | Vista de cada demo funcionando a la vez en móvil (375), tablet (768) y escritorio (1280), con iframes reales para que se apliquen las media queries. Marcada `noindex`. |

Todos los datos son ficticios y las marcas de las demos son inventadas. Los proyectos reales se han anonimizado: no aparecen clientes, nombres de producto ni datos personales.

## Stack

- Angular 19 · standalone components · signals · control flow (`@if`, `@for`, `@switch`)
- Prerender (`outputMode: static`) de la home y del caso StoryIn: buscadores y herramientas de selección leen el contenido sin ejecutar JavaScript
- `SeoService`: canonical, descripción, `og:url` y `og:title` por ruta a partir de `title` y `data` en `app.routes.ts`
- Rutas con carga diferida por demo y `withComponentInputBinding()`
- SCSS con design tokens en custom properties, tema claro y oscuro
- Home y caso StoryIn en Atkinson Hyperlegible Next (y su Mono para el código); las demos usan Geist. Todas servidas desde el propio proyecto (`@fontsource-variable`)
- Sin librerías de componentes: modal sobre `<dialog>` nativo, patrón ARIA tabs, avisos con `aria-live`

## Detalles de interfaz

- Tablas anchas con columnas, cabecera y totales fijos (`position: sticky`) y sombra que solo aparece cuando hay contenido oculto (`ScrollShadowDirective`). En móvil solo se fija la columna clave.
- Cifras tabulares alineadas a la derecha con separador de miles siempre.
- Filtros en borrador con aviso de cambios sin aplicar.
- Deshacer en lugar de pedir confirmación cuando la acción es reversible.

## Interacción y CSS moderno

- **Comparador del hero:** la misma pantalla de StoryIn en Figma y programada, con un `input type="range"` accesible (teclado, táctil y lector de pantalla con `aria-valuetext`) que recorta la capa de Figma con `clip-path`. Al cargar hace una pista animada con `@property --pos`, que desaparece con la primera interacción o con `prefers-reduced-motion`.
- **Cambio de tema con View Transitions:** el tema nuevo se revela en un círculo que nace del botón. Sin soporte o con movimiento reducido, cambia al instante.
- **`field-sizing: content`** en la caja del chat del asistente y en los selectores de la bandeja de cobros.
- **Sección actual en el menú** con `scroll-target-group` y `:target-current`.

## Identidad visual (`src/styles/_limpio.scss`)

- Casi monocromo, con bermellón solo en los detalles que guían (comparador, foco, números de los pasos, hover de enlaces).
- Atkinson Hyperlegible Next con una escala de tercera mayor (1,25) sobre 17 px: 14, 17, 21, 26, 33, 52 y 84 px, definida en variables `--fs-0` a `--fs-6`.
- Fotografía en blanco y negro con grano de película (SVG `feTurbulence`) y pie editorial.

## Responsive

- Web corporativa según su especificación: márgenes 32 → 20 px, titulares 64 → 48 → 34 px, rejillas 4/3 → 2 → 1 columna, menú hamburguesa en tablet y barra inferior fija con las acciones en móvil.
- Intranet: en móvil los filtros se pliegan tras un botón y la tabla de expedientes pasa a tarjetas con orden y selección; en tablet y escritorio se mantiene la tabla con columnas fijas.
- Asistente: la barra lateral y el panel de criterios se apilan en pantallas estrechas.

## Accesibilidad

- Landmarks, enlace de salto y foco visible en todos los controles
- Pestañas navegables con flechas, Inicio y Fin
- Regiones desplazables enfocables con teclado y descritas con `aria-label`
- Modales con foco atrapado, Escape y retorno del foco
- Errores de formulario asociados con `aria-describedby` y foco en el primer campo con error
- Respeta `prefers-reduced-motion` y `prefers-color-scheme`
- axe-core (WCAG 2.2 AA y buenas prácticas): 0 incidencias en la home y en el caso StoryIn, en claro y en oscuro. Sin desbordes de 320 a 1440 px

## Desarrollo

```bash
npm install
npm start          # http://localhost:4200
npm run build      # salida en dist/portfolio-cmf/browser
```

## Despliegue en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En Vercel: **Add New → Project** e importa el repositorio.
3. Vercel detecta Angular y lee `vercel.json` (build `npm run build`, salida `dist/portfolio-cmf/browser`, y reescritura a `index.html` para que funcionen las rutas de las demos).
4. Pulsa **Deploy**.

## Estructura

```
src/
  styles/                 tokens, base, estilos de la home, efectos de CSS moderno y kit de controles de las demos
  app/
    core/                 tema, metadatos por ruta (SEO) y utilidades de contraste WCAG
    shared/               directiva de pestañas, modal, avisos y barra de demo
    pages/home/           portfolio
    pages/caso-storyin/   caso de estudio de StoryIn
    pages/responsive/     vista de las demos en tres pantallas
    demos/asistente/      caso 01
    demos/cobros/         caso 02
    demos/design-system/  caso 03
    demos/web/            web corporativa
```
