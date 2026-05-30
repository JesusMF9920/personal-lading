/* Flags de capacidad/preferencia, evaluados una vez en el cliente.
   Usados para desactivar efectos en touch o con movimiento reducido. */
export const prefersReduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

export const isTouch = window.matchMedia("(hover: none)").matches;
