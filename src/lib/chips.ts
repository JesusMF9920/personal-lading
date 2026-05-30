/* Spotlight que sigue al cursor dentro de los chips del stack
   (vía custom props --mx/--my que usa el ::before del chip). */
export function initChipSpotlight(): void {
  document.querySelectorAll<HTMLElement>(".chip").forEach((chip) => {
    chip.addEventListener("mousemove", (e) => {
      const r = chip.getBoundingClientRect();
      chip.style.setProperty(
        "--mx",
        ((e.clientX - r.left) / r.width) * 100 + "%",
      );
      chip.style.setProperty(
        "--my",
        ((e.clientY - r.top) / r.height) * 100 + "%",
      );
    });
  });
}
