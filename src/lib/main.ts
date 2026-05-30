/* Orquestador de las interacciones del sitio. Cargado como <script> (módulo,
   deferred) desde Base.astro. La terminal se autoinicializa por su import. */
import { initTheme } from "~/lib/theme";
import { initCursor } from "~/lib/cursor";
import { initNav } from "~/lib/nav";
import { initReveal } from "~/lib/reveal";
import { initMagnetic } from "~/lib/magnetic";
import { initParallax } from "~/lib/parallax";
import { initRoles } from "~/lib/roles";
import { initTilt } from "~/lib/tilt";
import { initChipSpotlight } from "~/lib/chips";
import { initSticker } from "~/lib/sticker";
import { initCounters } from "~/lib/counters";
import { initCopy } from "~/lib/copy";
import "~/lib/terminal"; // cablea los disparadores del "modo dev"

function boot(): void {
  initTheme();
  initCursor();
  initNav();
  initReveal();
  initMagnetic();
  initParallax();
  initRoles();
  initTilt();
  initChipSpotlight();
  initSticker();
  initCounters();
  initCopy();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
