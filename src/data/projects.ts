import type { Project } from "~/data/types";

/* Trabajo seleccionado (4 proyectos destacados). Reemplaza con los tuyos:
   nombre, rol, 1 línea de impacto (usuarios/performance/ingresos), stack y links. */
export const projects: Project[] = [
  {
    id: "001",
    title: "Nombre del Proyecto",
    role: "Fullstack · Lead",
    description:
      "Una línea sobre qué problema resolviste y el impacto real: usuarios, performance o ingresos. Cámbialo por tu proyecto estrella.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "AWS"],
    links: [
      { label: "Ver caso ↗", href: "#" },
      { label: "Código ↗", href: "#" },
    ],
  },
  {
    id: "002",
    title: "App Móvil",
    role: "Mobile · React Native",
    description:
      "App nativa multiplataforma con sincronización offline y notificaciones en tiempo real. Reemplaza con tu descripción.",
    tags: ["React Native", "Node.js", "MongoDB", "Lambda"],
    links: [
      { label: "Ver caso ↗", href: "#" },
      { label: "App Store ↗", href: "#" },
    ],
  },
  {
    id: "003",
    title: "Plataforma SaaS",
    role: "Fullstack · Infra",
    description:
      "Dashboard multi-tenant con APIs serverless y pipeline CI/CD. Describe la arquitectura y por qué fue interesante.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Serverless"],
    links: [
      { label: "Ver caso ↗", href: "#" },
      { label: "Demo ↗", href: "#" },
    ],
  },
  {
    id: "004",
    title: "Proyecto Open Source",
    role: "Creador · Maintainer",
    description:
      "Herramienta o librería que construiste y la comunidad usa. Cuenta la historia y los números que la respaldan.",
    tags: ["TypeScript", "Node.js", "CLI"],
    links: [
      { label: "GitHub ↗", href: "#" },
      { label: "Docs ↗", href: "#" },
    ],
  },
];
