/* Contrato que la terminal expone a los comandos. */
export interface TerminalUI {
  /** Agrega una fila al cuerpo y la devuelve (para mutarla, p. ej. barras). */
  add(html: string, cls?: string): HTMLElement;
  /** Línea en blanco. */
  gap(): void;
  /** Limpia el cuerpo. */
  clear(): void;
  /** Cierra la terminal y vuelve al sitio. */
  close(): void;
  /** Alterna verde ↔ ámbar. */
  toggleTheme(): void;
  /** Tema actual ("green" | "amber"). */
  getTheme(): string;
}

export type CommandFn = (ui: TerminalUI, args?: string) => void;
