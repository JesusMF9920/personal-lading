/* Copiar al portapapeles (email) con toast de confirmación.
   Cualquier elemento con `data-copy` dispara la copia. */
export function initCopy(): void {
  const toast = document.querySelector<HTMLElement>(".copy-toast");
  document.querySelectorAll<HTMLElement>("[data-copy]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const text = el.dataset.copy ?? "";
      navigator.clipboard
        .writeText(text)
        .then(() => {
          if (!toast) return;
          toast.textContent = "✓ Copiado: " + text;
          toast.classList.add("show");
          setTimeout(() => toast.classList.remove("show"), 2000);
        })
        .catch(() => {
          /* portapapeles no disponible */
        });
    });
  });
}
