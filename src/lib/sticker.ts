import { isTouch } from "~/lib/motion";

/* Sticker arrastrable del hero: se puede mover con el puntero y vuelve a su
   sitio al soltarlo. */
export function initSticker(): void {
  const sticker = document.querySelector<HTMLElement>(".sticker");
  if (!sticker || isTouch) return;

  let dragging = false;
  let ox = 0;
  let oy = 0;
  let curX = 0;
  let curY = 0;

  sticker.addEventListener("pointerdown", (e) => {
    dragging = true;
    ox = e.clientX - curX;
    oy = e.clientY - curY;
    sticker.setPointerCapture(e.pointerId);
    sticker.style.transition = "none";
  });
  sticker.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    curX = e.clientX - ox;
    curY = e.clientY - oy;
    sticker.style.transform = `translate(${curX}px, ${curY}px)`;
  });
  const release = (): void => {
    if (!dragging) return;
    dragging = false;
    sticker.style.transition = "transform .6s cubic-bezier(.34,1.56,.64,1)";
    curX = 0;
    curY = 0;
    sticker.style.transform = "translate(0,0)";
  };
  sticker.addEventListener("pointerup", release);
  sticker.addEventListener("pointercancel", release);
}
