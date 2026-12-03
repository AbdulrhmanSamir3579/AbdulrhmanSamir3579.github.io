import type { ProjectMeta } from "@/content/types";

/** Display order. Copy for each slug lives in `en.ts` / `ar.ts`. */
export const projectMeta: ProjectMeta[] = [
  {
    slug: "comply360",
    kind: "featured",
    orgKey: "expanders360",
    start: "2026-01",
    end: "present",
    stack: ["Angular 22", "Nx", "Zoneless + OnPush", "Signal Forms", "TypeScript 6", "Stripe", "Playwright"],
    links: [
      { kind: "suite", href: "https://360-technologies.com/en/" },
      { kind: "site", href: "https://comply360.io/en" },
    ],
    parts: [
      {
        id: "comply360",
        name: "Comply360",
        contribution: "core",
        links: [
          { kind: "site", href: "https://comply360.io/en" },
        ],
      },
      {
        id: "expand360",
        name: "Expand360",
        contribution: "core",
        links: [{ kind: "site", href: "https://www.expand360.io/en" }],
      },
      {
        id: "360-technologies",
        name: "360 ecosystem",
        contribution: "core",
        links: [{ kind: "suite", href: "https://360-technologies.com/en/" }],
      },
      {
        id: "signals360",
        name: "Signals360",
        contribution: "core",
        links: [{ kind: "preview", href: "https://dev.signals360.tech/" }],
      },
      {
        id: "belvro-wealth",
        name: "Belvro Wealth",
        contribution: "contribution",
        links: [{ kind: "site", href: "https://belvrowealth.com/" }],
      },
    ],
  },
  {
    slug: "epath-erp",
    kind: "featured",
    orgKey: "skyapps",
    start: "2025-12",
    end: "present",
    stack: ["Angular 21", "NgRx", "Signals", "ECharts", "Tailwind CSS", "ngx-translate", "Vitest"],
    links: [{ kind: "demo", href: "https://demo.skyapps.me/" }],
  },
  {
    slug: "skyapps-website",
    kind: "featured",
    orgKey: "skyapps",
    start: "2026-09",
    end: "present",
    stack: ["Next.js 16", "React 19", "Tailwind CSS", "Static export", "JSON-LD"],
    links: [{ kind: "site", href: "https://website.skyapps.me/" }],
  },
  {
    slug: "leen",
    kind: "featured",
    orgKey: "personal",
    start: "2026-10",
    end: "present",
    stack: ["NestJS 11", "Prisma", "PostgreSQL", "Redis", "Next.js 15", "TanStack Query", "Turborepo"],
    links: [],
    badge: "private",
  },
  {
    slug: "etolv-tourism-erp",
    kind: "earlier",
    orgKey: "etolv",
    start: "2022-10",
    end: "2024-08",
    stack: ["Angular 8 · 11 · 18", "TypeScript", "RxJS", "PrimeNG", "Chart.js"],
    links: [
      { kind: "live", href: "https://portal.etolv.net/newportal/login" },
      { kind: "site", href: "https://etolv.com/" },
    ],
  },
  {
    slug: "film-sa-red-sea",
    kind: "earlier",
    orgKey: "next",
    start: "2024-08",
    end: "2025-12",
    stack: ["Angular 18–19", "Angular Animations", "JWT", "SCSS"],
    links: [],
  },
  {
    slug: "daem-spi-hwadi",
    kind: "earlier",
    orgKey: "next",
    start: "2024-08",
    end: "2025-12",
    stack: ["Angular 18–19", "SSR", "Chart.js", "ECharts", "NgRx", "globe.gl"],
    links: [],
  },
];
