/** Tipos del contenido del portafolio. Editar los datos en los archivos
 *  hermanos (site.ts, projects.ts, ...). Estos datos alimentan tanto el
 *  sitio editorial como la terminal "modo dev". */

export interface SocialLink {
  /** Etiqueta visible en el sitio (p. ej. "GitHub ↗"). */
  label: string;
  /** URL real del perfil. */
  href: string;
  /** Clave corta usada por la terminal (about/contact). */
  key: "github" | "linkedin" | "x";
  /** Texto que muestra la terminal (p. ej. "github.com/tu-usuario"). */
  handle: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  /** Número de orden, p. ej. "001". */
  id: string;
  title: string;
  /** Rol/etiqueta, p. ej. "Fullstack · Lead". */
  role: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
  /** Ruta de la captura (en /public). Si falta, se muestra placeholder. */
  image?: string;
}

export interface StackItem {
  name: string;
  /** Glifo del ícono mostrado en el sitio. */
  icon: string;
  /** Categoría larga para el sitio, p. ej. "Frontend / SSR". */
  category: string;
  /** Etiqueta corta para la terminal, p. ej. "frontend". */
  short: string;
  /** Nivel 0–100 para las barras de la terminal. */
  level: number;
}

export interface Experience {
  period: string;
  title: string;
  company: string;
  description: string;
}

export interface Post {
  category: string;
  /** Fecha corta, p. ej. "2026·04". */
  date: string;
  title: string;
  excerpt: string;
  href: string;
}

export interface SiteConfig {
  /** Nombre mostrado en el sitio (nav, footer, hero). */
  name: string;
  /** Usuario/handle en minúsculas para la terminal. */
  handle: string;
  role: string;
  /** Rol extendido para la terminal (con infra). */
  roleLong: string;
  email: string;
  location: string;
  /** Texto del badge "disponible" en el hero. */
  availability: string;
  yearsExp: number;
  /** Palabra grande del hero que se parte en chars al hover. */
  heroWord: string;
  /** Segunda línea del título (resaltada). */
  heroAccentWord: string;
  /** Palabras que rotan en el subtítulo del hero. */
  roles: string[];
  stats: Stat[];
  /** Tecnologías del marquee. */
  marquee: string[];
  socials: SocialLink[];
  /** Ruta del CV en /public. */
  cvUrl: string;
  /** Metadatos SEO. */
  meta: {
    title: string;
    description: string;
    /** Imagen OG en /public. */
    ogImage: string;
  };
}
