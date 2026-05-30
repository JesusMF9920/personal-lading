/* Toggle de tema claro/oscuro del sitio. El tema inicial lo aplica el script
   anti-FOUC inline de Base.astro; aquí solo cableamos el botón + persistencia. */
const KEY = "wf-theme";

export function initTheme(): void {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* almacenamiento no disponible */
    }
  });
}
