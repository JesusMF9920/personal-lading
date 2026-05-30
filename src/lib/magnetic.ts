import { isTouch, prefersReduced } from "~/lib/motion";

/* Botones magnéticos: el elemento se desplaza hacia el cursor.
   `data-magnetic` define la fuerza (0–1). */
export function initMagnetic(): void {
  if (isTouch || prefersReduced) return;
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const str = parseFloat(el.dataset.magnetic ?? "") || 0.35;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * str}px, ${y * str}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}
