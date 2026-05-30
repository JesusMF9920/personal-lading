// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Tailwind v4 se procesa vía PostCSS (postcss.config.mjs) en lugar del plugin
// de Vite, por compatibilidad con el resolver de Astro 6.
// https://astro.build/config
export default defineConfig({
  // TODO: reemplaza por tu dominio real (usado en canonical, OG y sitemap).
  site: "https://tudominio.dev",
  integrations: [sitemap()],
});
