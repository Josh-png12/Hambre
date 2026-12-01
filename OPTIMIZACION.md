# Optimización y animación de inicio

Medido con Lighthouse 13 (móvil, Slow 4G simulado, CPU ×4) sobre `npm run build && npm start`, mediana de 5 corridas. "Antes" es el código original (commit `e1fb0f8`) construido y medido en una copia limpia en la misma máquina.

| Métrica | Antes | Después | Meta |
|---|---|---|---|
| Performance | 87 | **98** | ≥ 95 |
| Accessibility | 96 | **100** | 100 |
| Best Practices | 100 | **100** | 100 |
| SEO | 100 | **100** | 100 |
| LCP | 3,39 s | **0,93 s** | < 2,0 s |
| CLS | 0 | **0,001** | < 0,05 |
| TBT | 256 ms | **139 ms** | < 150 ms |
| Speed Index | 1,99 s | 2,26 s | — |
| JS inicial (6 → 10 archivos) | 616,9 KB · 188,8 KB gzip | 558,5 KB · 173,5 KB gzip | — |
| Nodos DOM | 1110 | 1042 | — |

**Speed Index sube a propósito:** el splash tapa el hero ~2 s y Lighthouse lo cuenta como página incompleta. El LCP no se ve afectado (el h1 pinta debajo del overlay).

Las capturas están en `docs/optimizacion/`:
`antes-hero-390.png`, `final-hero-390.png`, `antes-hero-1440.png`, `final-hero-1440.png` y `splash-tira.png` (fotogramas del splash).
Diferencia de píxeles del hero frente al original: 0,4 %, todo en el moteado de la pintura gastada del rótulo (textura equivalente, no idéntica). La altura de la página completa es idéntica (8598 px a 390, 3170 px a 1440).

## Qué se cambió y por qué

**Splash** (`Splash.tsx`, script en `layout.tsx`, reglas en `globals.css`)
- Overlay `fixed z-[60]` renderizado en servidor; el hero se pinta normal debajo, así que no bloquea LCP ni SEO.
- Dura ~1,85 s desde el primer cuadro animado. Una vez por sesión (`sessionStorage`); un script inline antes de pintar lo apaga con `data-splash="off"` si ya se vio o si hay `prefers-reduced-motion`.
- Clic, Esc o el botón "Saltar" lo cierran en ~230 ms. Bloquea el scroll del body y lo restaura.
- El h1 `.sello` solo anima con `data-ready="1"` o `data-splash="off"`.
- Animaciones con `transform`/`opacity` (WAAPI, sin trabajo por fotograma en el hilo principal).
- Respaldo si el JS no llega: CSS lo oculta a los 8 s y `<noscript>` lo quita.

**Causa principal del LCP (3,4 s → 0,93 s)**
- El h1 usaba `filter:url(#gastado)` (`feTurbulence`). Mi primer reemplazo, `mask-image`, **seguía retrasando el LCP** en la simulación de Lighthouse (al quitarlo bajaba a 0,92 s). Quedó como un `::after` con los agujeros pintados del color del fondo (`/textura-gastado-v2.png`, 4,8 KB): mismo aspecto, fuera del camino del LCP.
- `.grano` pasó de SVG con `feTurbulence` a `/grano-v1.png` (4 KB).
- `.sello` arranca visible (sin `opacity: 0`).

**JS**
- `LazyMotion` (async, `domAnimation`) con `m.*` y `strict`; `domMax` solo dentro de `Comanda` (usa `layout`).
- `Comanda` y `Sheet` con `next/dynamic` (`ssr: false`), precargados en `pointerenter`/`focus`.
- `Hambrometro`, `#sedes` y el footer con `content-visibility: auto`.

**Arepas** (`Arepa.tsx`)
- `useId` para el `clipPath` (sin IDs duplicados), `memo`, geometría en `useMemo`, prop `detail="low"` (mitad de ingredientes y sin humo) en miniaturas de carta y comanda, y prop `part` para armar la arepa por mitades en el splash.
- El humo es un SVG aparte en su propia capa (antes repintaba la arepa entera en cada fotograma) y se pausa fuera de pantalla con `IntersectionObserver`.

**Fuentes**
- Solo subsets `latin` y solo los pesos usados (Barlow 400/500, Barlow Condensed 500/600/700, Bangers 400, Bowlby One 400), todas con `font-display: swap`.
- Bowlby One se sirve desde `/fonts/` con `<link rel="preload">`, único preload. CLS medido: 0,001, sin necesidad de `size-adjust`.

**Cabeceras y CSS** (`next.config.ts`)
- `Cache-Control: immutable` para `/fonts/*`, `grano-v1.png` y `textura-gastado-v2.png` (nombres versionados).
- `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- Header sin `backdrop-blur` (`bg-asfalto/95`).
- `@next/bundle-analyzer` instalado: `ANALYZE=true npx next build --webpack` (con Turbopack no funciona; el wrapper solo se activa con `ANALYZE=true`).

**Accesibilidad**
- Contraste: negro sobre `aji` daba 3,77:1. Nuevo token `--color-aji-fondo: #ee3322` (4,56:1) usado solo en el fondo del hambrómetro.
- Los diálogos (ficha y comanda) ahora atrapan Tab, cierran con Esc y devuelven el foco al botón que los abrió.
- JSON-LD verificado (Restaurant, 8 ítems de menú, 3 sedes), con `<` escapado.

## Cosas que probé y no valieron la pena

- `experimental.inlineCss`: no mejoró el LCP e infló el HTML a 309 KB. Revertido.
- Cargar las fuentes secundarias después del LCP, con fallbacks de métricas ajustadas: no hacía falta una vez resuelta la máscara (mismo resultado cargándolas de inmediato). Revertido por simple.
- `experimental.optimizePackageImports: ["motion"]` queda activado, pero no aislé un efecto medible.

## Pendientes y avisos

- **Contraste fuera del alcance medido:** `hueso` sobre `aji` (4,15:1) en el contador del header y los errores de la comanda, y `aji` sobre `carbon` en el número de la ficha, quedan por debajo de 4,5:1 en texto pequeño. Lighthouse no los detecta (solo aparecen con el carrito lleno o en la ficha). Cambiarlos modificaría el diseño; decídelo tú.
- Los datos de `config.ts` (WhatsApp `570000000000`, "Sede 1/2/3") siguen siendo de relleno.
- Las mediciones de esta máquina variaron mucho entre sesiones (TBT de 150 ms a 3 s sin cambios de código); por eso las cifras de arriba son medianas de corridas seguidas y el "antes" se midió de nuevo al final.
