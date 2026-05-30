import { isTouch, prefersReduced } from "~/lib/motion";

/* Parallax del hero: el grid y los blobs se desplazan con el mouse. */
export function initParallax(): void {
  if (isTouch || prefersReduced) return;
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!hero) return;
  const grid = document.querySelector<HTMLElement>(".hero-grid");
  const blobs = Array.from(document.querySelectorAll<HTMLElement>(".blob"));

  hero.addEventListener("mousemove", (e) => {
    const cx = e.clientX / innerWidth - 0.5;
    const cy = e.clientY / innerHeight - 0.5;
    if (grid) grid.style.transform = `translate(${cx * 22}px, ${cy * 22}px)`;
    blobs.forEach((b, i) => {
      const f = (i + 1) * 14;
      b.style.transform = `translate(${cx * f}px, ${cy * f}px)`;
    });
  });
}
