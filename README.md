# GCL Global Website

Sitio web de GCL Global — **React 18 + Vite + React Router**.

Puerto **fiel** del export estático de WordPress/Visual Composer: el markup, las
clases y los CSS originales se conservan intactos, de modo que el resultado es
visualmente idéntico al sitio anterior. Lo que cambia es la arquitectura: las 7
vistas ya no viven en carpetas separadas con el header y el footer duplicados,
sino como componentes en `src/pages/` sobre un layout compartido.

## Estructura

```
gcl-global/
├── index.html                # Entry de Vite: carga los CSS originales
├── legacy/                   # HTML original de WordPress (fuente de verdad)
│   ├── index.html
│   ├── contact-us/index.html
│   └── ...                   # solo se lee para regenerar; no se despliega
├── public/                   # Assets originales SIN modificar
│   ├── css/                  # incluye wp-inline.css (estilos <style> extraídos)
│   ├── js/  images/  fonts/
├── src/
│   ├── main.jsx
│   ├── App.jsx               # todas las rutas
│   ├── components/
│   │   ├── Layout.jsx        # Header + vista + Footer + hooks legacy
│   │   ├── Header.jsx        # a mano: el item activo depende de la ruta
│   │   ├── Footer.jsx        # a mano: idem + menú móvil
│   │   ├── HeroSlider.jsx    # slider del home, en React
│   │   └── ScrollToTop.jsx
│   ├── pages/                # TODAS las vistas, en una sola carpeta
│   │   ├── Home.jsx                    (autogenerado)
│   │   ├── GrowthDrivenDesign.jsx      (autogenerado)
│   │   ├── InboundMarketing.jsx        (autogenerado)
│   │   ├── ContactUs.jsx               (autogenerado)
│   │   ├── PostSocialMedia.jsx         (autogenerado)
│   │   ├── PostGrowthDrivenDesign.jsx  (autogenerado)
│   │   └── PostInboundMarketing.jsx    (autogenerado)
│   ├── data/menu.js          # menú + clases current-menu-item de WordPress
│   └── lib/
│       ├── usePageSetup.js       # <title> y clases de <body> por página
│       └── useLegacyBehaviour.js # comportamientos jQuery portados a React
└── tools/                    # generadores y verificación (no se despliegan)
```

## Cómo se hizo el puerto

Las páginas **no se transcribieron a mano**: `tools/generate-pages.cjs` lee el
HTML de `legacy/`, extrae el `<main>` y lo convierte a JSX preservando cada
clase, id y estilo inline. Para volver a generarlas:

```bash
npm run generate:pages    # legacy/*.html  ->  src/pages/*.jsx
npm run generate:styles   # <style> de los <head>  ->  public/css/wp-inline.css
```

`Header.jsx` y `Footer.jsx` **sí** están escritos a mano, porque el elemento
activo del menú depende de la ruta —algo que el HTML estático no podía expresar—
y porque se comparten entre las 7 vistas.

### Detalles no obvios del conversor

Estas cuatro cosas costaron encontrarlas y explican por qué el resultado es
idéntico al píxel; si tocas `tools/html-to-jsx.cjs`, no las rompas:

- **Espacios en blanco.** HTML colapsa los espacios pero **no los elimina**, y
  entre elementos `inline-block` ese espacio ocupa ancho real. Se emiten como
  `{' '}` explícitos porque JSX descarta el espacio que contiene saltos de línea.
- **`&nbsp;` (U+00A0).** No colapsa en HTML, pero Babel sí lo recorta al usar
  `\s`. Cuando un texto empieza o acaba con uno, se emite como string JS.
- **`!important` inline.** React lo ignora en el objeto `style`. El conversor lo
  mueve a `data-important-style` y `useImportantStyles()` lo aplica con
  `setProperty(..., 'important')`.
- **`<noscript>`.** Sus `<style>` se excluyen: contenían un `opacity: 1` que
  anulaba las animaciones de Visual Composer.

## Comportamientos legacy portados

`src/lib/useLegacyBehaviour.js` reemplaza el jQuery original — el sitio ya no
carga jQuery ni ninguno de los 22 scripts del export:

| Original | Ahora |
|---|---|
| `window.onscroll` + `sticky-animate` | `useStickyNavbar()` |
| jQuery `fadeIn/fadeOut` en `[data-popup]` | `usePopups()` |
| `js_composer_front.min.js` (filas full-width) | `useVcFullWidthRows()` |
| Animaciones `wpb_animate_when_almost_visible` | `useVcAnimations()` (IntersectionObserver) |
| Slider custom inyectado por `innerHTML` | `HeroSlider.jsx` |
| `responsive-menu-pro` | estado en `Footer.jsx` |

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # -> dist/
npm run preview
```

## Verificación visual

`tools/verify-visual.mjs` levanta el original y la versión React, hace captura
completa de las 7 páginas y las compara píxel a píxel:

```bash
npm i -D playwright pixelmatch pngjs      # solo para verificar
node tools/static-server.mjs ./legacy-con-assets 8902   # original
node tools/static-server.mjs ./dist 8904                # build React
node tools/verify-visual.mjs <dir-salida> http://localhost:8902 http://localhost:8904
```

Resultado de la última comparación (viewport 1440px, página completa):

| Página | Distintos | % |
|---|---|---|
| home | 8 | 0.000% |
| contact-us | 0 | 0.000% |
| inbound-marketing | 1034 | 0.010% |
| growth-driven-design | 1034 | 0.017% |
| post inbound | 1064 | 0.031% |
| post gdd | 1166 | 0.034% |
| post social | 1466 | 0.045% |

Las diferencias restantes son de dos tipos, ambas **a favor de la versión React**:

1. **El símbolo `©` del pie.** Los HTML originales de las subpáginas tienen el
   byte corrupto (`U+FFFD`, se ve como `�`); solo `legacy/index.html` lo tiene
   bien. La versión React usa el correcto en todas.
2. **Redondeo sub-píxel** de ~0.02 px en tres textos en negrita — invisible.

Además, el original lanza **21 peticiones fallidas únicas** (404 de
`style.min.css`, `advanced-buttons.min.css`, extensiones de Revolution Slider,
llamadas externas a Skype y a `gcl-global.com`). La versión React: **cero**.

## Rutas

Las URLs originales se mantienen exactamente:

- `/`
- `/growth-driven-design`
- `/inbound-marketing`
- `/contact-us`
- `/wave-of-social-media-overwhelms-digital-marketing-in-2018`
- `/how-can-a-growth-driven-design-optimize-your-website`
- `/inbound-marketing-a-coming-of-age-technique-loved-by-all`

## Despliegue en Vercel

Vercel detecta Vite automáticamente. `vercel.json` define el build, el rewrite
de SPA (excluyendo `/css`, `/js`, `/images`, `/fonts` y `/assets`), las cabeceras
de seguridad y el cache de assets.

```bash
vercel          # preview
vercel --prod   # producción
```

## Pendiente

- El formulario "QUESTION" del pie sigue mostrando el shortcode
  `[contact-form-7 id="366"]` como texto, igual que en el original: el export
  estático nunca incluyó el formulario. Hay que conectarlo a un endpoint real.
- Al ser una SPA, los metadatos por página (Yoast, Open Graph, schema.org) ya no
  se sirven en el HTML inicial. Si el SEO importa, conviene prerenderizar o
  migrar a Next.js.
