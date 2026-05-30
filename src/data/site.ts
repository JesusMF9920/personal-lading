import type { SiteConfig } from "~/data/types";

/* ============================================================
   CONFIGURACIÓN DEL SITIO — reemplaza estos placeholders por tus
   datos reales. Esto alimenta el sitio Y la terminal "modo dev".
   ============================================================ */
export const siteConfig: SiteConfig = {
  name: "[Tu Nombre]",
  handle: "[tu_nombre]",
  role: "Fullstack & Mobile Developer",
  roleLong: "Fullstack & Mobile Developer · infra",
  email: "hola@tudominio.dev",
  location: "Remoto · GMT-6",
  availability: "Disponible para proyectos · Remoto / GMT-6",
  yearsExp: 5,
  heroWord: "creative",
  heroAccentWord: "developer.",
  roles: ["fullstack", "mobile", "cloud-native", "a escala"],
  stats: [
    { value: 5, suffix: "+", label: "años construyendo" },
    { value: 40, suffix: "+", label: "proyectos enviados" },
    { value: 12, suffix: "", label: "stacks dominados" },
  ],
  marquee: [
    "Next.js",
    "Node.js",
    "NestJS",
    "AWS Lambda",
    "PostgreSQL",
    "MongoDB",
    "React Native",
    "TypeScript",
  ],
  socials: [
    {
      label: "GitHub ↗",
      href: "#",
      key: "github",
      handle: "github.com/tu-usuario",
    },
    {
      label: "LinkedIn ↗",
      href: "#",
      key: "linkedin",
      handle: "in/tu-perfil",
    },
    {
      label: "X / Twitter ↗",
      href: "#",
      key: "x",
      handle: "@tu_handle",
    },
  ],
  cvUrl: "/cv/cv.pdf",
  meta: {
    title: "[Tu Nombre] — Fullstack & Mobile Developer",
    description:
      "Portafolio de [Tu Nombre], desarrollador Fullstack & Mobile con 5 años construyendo productos end-to-end: del concepto al deploy. Next.js, Node, NestJS, AWS, PostgreSQL, MongoDB.",
    ogImage: "/og.png",
  },
};
