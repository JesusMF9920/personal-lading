/* Helpers de render de la terminal. */

/** Escapa HTML para imprimir texto del usuario/datos de forma segura. */
export function esc(s: string): string {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Barra de progreso ASCII (0–100) para stack y descarga de CV. */
export function bar(p: number): string {
  const total = 20;
  const on = Math.round((p / 100) * total);
  return (
    '<span class="tm-bar2">' +
    "█".repeat(on) +
    '</span><span class="tm-barbg">' +
    "░".repeat(total - on) +
    "</span> " +
    p +
    "%"
  );
}
