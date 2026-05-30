import { isTouch, prefersReduced } from "~/lib/motion";

/* Tilt 3D en las tarjetas de proyecto según la posición del cursor. */
export function initTilt(): void {
  if (isTouch || prefersReduced) return;
  document.querySelectorAll<HTMLElement>(".project").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1100px) rotateX(${py * -3.5}deg) rotateY(${px * 3.5}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}
