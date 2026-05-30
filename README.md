# Portafolio — "Warm Future + Modo Dev"

Portafolio personal construido con **Astro + TypeScript + Tailwind v4**. Recrea el
diseño "Warm Future" (sitio editorial cálido) con un **modo dev secreto**: una
terminal interactiva full-screen que se abre con `` ` ``/`~`, el botón `>_` del nav,
o tecleando `dev`.

## Stack

- **Astro 6** — HTML estático cero-JS por default; las partes interactivas cargan como islas (`<script>`).
- **TypeScript** estricto.
- **Tailwind v4** vía `@tailwindcss/vite` + estilos `<style>` scoped por componente.
- **Fuentes self-hosted** (Fontsource): Bricolage Grotesque, Space Grotesk, Space Mono, JetBrains Mono.
- **SEO**: `@astrojs/sitemap`, meta/OG en el layout base.

## Scripts

```bash
npm run dev       # servidor de desarrollo (localhost:4321)
npm run build     # build estático a dist/
npm run preview   # sirve el build
npm run check     # astro check (type-check)
npm run format    # prettier --write
```

## Estructura

```
src/
├── layouts/Base.astro        # head (meta/OG/fuentes), anti-FOUC, slot
├── pages/index.astro         # compone las secciones + Terminal
├── styles/                   # global.css (tokens + Tailwind), terminal.css (CRT)
├── data/                     # contenido tipado (ÚNICA fuente de verdad)
├── components/               # secciones .astro (Nav, Hero, Projects, ...)
└── lib/                      # interacciones TS (cursor, magnetic, tilt, terminal, ...)
```

Alias de import: `~/*` → `src/*` (p. ej. `import { siteConfig } from "~/data/site"`).

## Personalización

Todo el contenido vive tipado en `src/data/`. Reemplaza los placeholders:

- `src/data/site.ts` — nombre, email, ubicación, redes, ruta del CV.
- `src/data/projects.ts`, `stack.ts`, `experience.ts`, `posts.ts`.
- `public/` — `cv/cv.pdf`, `og.png`, retrato y capturas en `images/`.
- `astro.config.mjs` — `site` con tu dominio real.

Estos datos alimentan **tanto el sitio como la terminal**, así que se editan en un solo lugar.
