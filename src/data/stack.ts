import type { StackItem } from "~/data/types";

/* El stack del día a día. `category` se muestra en el sitio; `short` y `level`
   alimentan las barras de la terminal (`cat ~/.stackrc`). */
export const stack: StackItem[] = [
  {
    name: "Next.js",
    icon: "N",
    category: "Frontend / SSR",
    short: "frontend",
    level: 95,
  },
  {
    name: "Node.js",
    icon: "⬡",
    category: "Runtime",
    short: "runtime",
    level: 95,
  },
  {
    name: "NestJS",
    icon: "Ne",
    category: "Backend",
    short: "backend",
    level: 90,
  },
  {
    name: "AWS Lambda",
    icon: "λ",
    category: "Serverless",
    short: "serverless",
    level: 88,
  },
  {
    name: "PostgreSQL",
    icon: "Pg",
    category: "SQL / Datos",
    short: "sql",
    level: 90,
  },
  { name: "MongoDB", icon: "M", category: "NoSQL", short: "nosql", level: 85 },
  {
    name: "React Native",
    icon: "RN",
    category: "Mobile",
    short: "mobile",
    level: 85,
  },
  {
    name: "TypeScript",
    icon: "TS",
    category: "Lenguaje",
    short: "lenguaje",
    level: 92,
  },
  {
    name: "AWS",
    icon: "☁",
    category: "Cloud / Infra",
    short: "cloud",
    level: 85,
  },
  { name: "Docker", icon: "D", category: "DevOps", short: "devops", level: 80 },
  {
    name: "CI/CD",
    icon: "⚙",
    category: "Pipelines",
    short: "pipelines",
    level: 82,
  },
  { name: "Redis", icon: "Re", category: "Cache", short: "cache", level: 78 },
];
