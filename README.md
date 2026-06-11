# Pablo Suárez Peña — Portfolio

Portfolio personal one-page construido con **Nuxt 3 + Vue 3 + TypeScript**. Estética de **brutalismo editorial tipo "ficha técnica"**: papel hueso, tinta negra y un único acento naranja; tipografía Archivo expandida en cuerpos gigantes + IBM Plex Mono para anotaciones. Animaciones: decode/scramble de texto, reveals con barrido de tinta, crosshair con coordenadas como cursor, filas que se invierten en hover, sello circular rotatorio y marquee. Sin dependencias de UI — CSS propio con design tokens.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
```

## Producción

```bash
npm run generate   # sitio estático en .output/public (ideal para Vercel/Netlify/Pages)
npm run build      # SSR con Nitro
```

## Estructura

- `app.vue` — composición de la página (one-pager por secciones)
- `components/` — Hero, Sobre, Experiencia, Proyectos, Stack, Contacto + FX (fondo, cursor, nav)
- `plugins/reveal.ts` — directiva `v-reveal` (IntersectionObserver, respeta `prefers-reduced-motion`)
- `assets/css/main.css` — design tokens y base global

## Accesibilidad

Skip-link, `focus-visible`, etiquetas ARIA y soporte completo de `prefers-reduced-motion` (todas las animaciones se desactivan).
