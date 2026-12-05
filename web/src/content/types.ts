/**
 * Content model. Language-neutral facts live in `profile.ts`, `projects.ts` and `experience.ts`;
 * all copy lives in `en.ts` / `ar.ts` (both `satisfies SiteContent`, so EN/AR stay in parity).
 */

export type ProjectSlug =
  | "comply360"
  | "epath-erp"
  | "skyapps-website"
  | "leen"
  | "etolv-tourism-erp"
  | "film-sa-red-sea"
  | "daem-spi-hwadi"
  | "trio-hr-module"
  | "momah-real-estate";

export type OrgKey = "expanders360" | "next" | "etolv" | "skyapps" | "personal";
export type ExperienceId = "expanders360" | "next" | "etolv";

export type LinkKind = "suite" | "live" | "site" | "demo" | "preview";
export type ProjectLink = { kind: LinkKind; href: string };

export type ProjectBadge = "private" | "contribution";

/** Page keys used by `tools/screenshots/targets.mjs`; labels live in `ui.gallery.pages`. */
export type PageKey =
  | "home"
  | "about"
  | "product"
  | "how-it-works"
  | "incorporation"
  | "compliance-navigator"
  | "governance"
  | "agreements"
  | "locations-assets"
  | "licenses-permits"
  | "obligations-deadlines"
  | "case-management"
  | "tax-compliance"
  | "documents-evidence"
  | "workforce-compliance"
  | "law-firm"
  | "retail"
  | "business"
  | "venture-capital"
  | "service-providers"
  | "pricing"
  | "contact"
  | "services"
  | "company-setup"
  | "packages"
  | "process"
  | "visa"
  | "sectors"
  | "why-egypt"
  | "investment-advisory"
  | "market-research"
  | "financial-education"
  | "solutions"
  | "partners"
  | "sign-in"
  | "dashboard"
  | "journals"
  | "approvals"
  | "trial-balance"
  | "chart-of-accounts"
  | "purchase-orders"
  | "stock-movements"
  | "schedule"
  | "students"
  | "question-bank"
  | "payments"
  | "honor-board"
  | "groups"
  | "public-page"
  | "partnerships"
  | "partner-details"
  | "group-ceo"
  | "cfo"
  | "cfo-balances"
  | "pmo"
  | "executive"
  | "demographics"
  | "quick-access"
  | "statistics"
  | "hrm"
  | "trio-travel"
  | "hospitality"
  | "excursiondesk"
  | "dispatch"
  | "gfactory"
  | "chatbot"
  | "crm"
  | "jirans"
  | "clients"
  | "product-menu"
  | "solutions-menu"
  | "products"
  | "why-360"
  | "ecosystem"
  | "exams"
  | "my-day"
  | "messages"
  | "store"
  | "reports"
  | "admin-home"
  | "requests-in-progress"
  | "film-summary"
  | "application-review"
  | "application-evaluation"
  | "incentive-awarding"
  | "progress-reports"
  | "progress-report"
  | "disbursement-documents"
  | "rebate-evaluation"
  | "rebate-payroll"
  | "land-prioritization"
  | "land-table"
  | "financial-overview"
  | "benchmark-gap-analysis"
  | "geospatial"
  | "analysis-start"
  | "business-model"
  | "statutory-matrix"
  | "extractor"
  | "accounting"
  | "reservations"
  | "reservation-reports"
  | "umrah-trips"
  | "umrah-housing"
  | "attendance-details"
  | "attendance"
  | "vacations-report"
  | "excuse-hours"
  | "tour";

export type MediaAsset = {
  id: string;
  /** default "image"; videos are MP4 with a WebP poster */
  type?: "image" | "video";
  src: string;
  poster?: string;
  width: number;
  height: number;
  device: "desktop" | "mobile";
  scheme: "light" | "dark";
  /** Comply360 suite: which part the shot belongs to */
  part?: string;
  /** Gallery tab for projects that show more than one product without suite parts ("Film SA admin") */
  site?: string;
  /** Which page of the site; every device / theme / language variant of a page shares it */
  page?: string;
  /** Language of the captured page, when the site has both */
  lang?: "en" | "ar";
  /** The whole scrollable page, not just the first screen */
  fullPage?: boolean;
  /** ~800px-wide copy of a full-page desktop shot (cards, the gallery stage on small screens) */
  preview?: string;
  /** Address shown in the gallery's browser bar (none for local builds and demo / dev hosts) */
  host?: string;
  thumb?: string;
};

/** `media.generated.json` — written by tools/screenshots */
export type MediaManifest = Partial<Record<ProjectSlug, MediaAsset[]>>;

export type ProjectPartMeta = {
  id: string;
  name: string;
  contribution: "core" | "contribution";
  links: ProjectLink[];
};

export type ProjectMeta = {
  slug: ProjectSlug;
  kind: "featured" | "earlier";
  orgKey: OrgKey;
  /** ISO `YYYY-MM` */
  start: string;
  end: string | "present";
  stack: string[];
  links: ProjectLink[];
  badge?: ProjectBadge;
  parts?: ProjectPartMeta[];
};

export type ProjectCopy = {
  title: string;
  org: string;
  role: string;
  summary: string;
  problem: string;
  /** Grouped so long contribution lists stay scannable on the case page */
  built: { title: string; items: string[] }[];
  outcome: string;
  note?: string;
  /** Copy for `ProjectMeta.parts`, keyed by part id */
  partCopy?: Record<string, { summary: string }>;
  /** alt text per media id */
  mediaAlt?: Record<string, string>;
};

export type MediaView = MediaAsset & {
  alt: string;
  /** Gallery tab: the suite part's name, else the host */
  group: string;
  /** Localized page name ("Pricing") when the shot has a page key */
  pageLabel?: string;
};

/** What the home-page card needs (no long-form fields, so it stays small over the wire). */
export type ProjectCardView = {
  slug: ProjectSlug;
  kind: ProjectMeta["kind"];
  title: string;
  org: string;
  summary: string;
  stack: string[];
  links: ProjectLink[];
  badge?: ProjectBadge;
  period: string;
  href: string;
  /** Best still for previews: a full-page desktop shot when there is one */
  cover?: MediaView;
  /** Distinct screens in the case-study gallery (device / theme / language variants count once) */
  screenCount: number;
  parts?: { id: string; name: string }[];
};

export type ExperienceMeta = {
  id: ExperienceId;
  url?: string;
  start: string;
  end: string | "present";
  projects: ProjectSlug[];
};

export type ExperienceCopy = {
  org: string;
  location: string;
  roles: string[];
  highlights: string[];
};

export type ExperienceView = ExperienceMeta &
  ExperienceCopy & {
    period: string;
    projectLinks: { title: string; href: string }[];
  };

export type UiStrings = {
  nav: {
    home: string;
    about: string;
    skills: string;
    experience: string;
    work: string;
    contact: string;
  };
  skipToContent: string;
  openMenu: string;
  closeMenu: string;
  homeAria: string;
  themeToLight: string;
  themeToDark: string;
  /** Label of the *other* language, in that language (e.g. "العربية" on the EN site) */
  switchLanguage: string;
  switchLanguageAria: string;
  downloadCv: string;
  present: string;
  links: Record<LinkKind, string>;
  badges: Record<ProjectBadge, string>;
  gallery: {
    /** "{title} — screenshots" */
    region: string;
    prev: string;
    next: string;
    /** "Show screenshot {n}" */
    showSlide: string;
    /** "{n} screenshots · swipe or use the arrow keys" */
    hint: string;
    /** badge on video thumbnails / slides */
    video: string;
    /** "{n} screens" */
    count: string;
    /** "Browse all {n} screens" — card link to the case-study gallery */
    browse: string;
    /** heading of the case-study gallery */
    title: string;
    desktop: string;
    mobile: string;
    light: string;
    dark: string;
    /** Labels of the page-language switch */
    langEn: string;
    langAr: string;
    /** aria-labels of the switch groups */
    deviceLabel: string;
    themeLabel: string;
    langLabel: string;
    pagesLabel: string;
    sitesLabel: string;
    /** Button that opens the full page in a viewer */
    expand: string;
    close: string;
    /** "Full page · scroll inside the frame" */
    scrollHint: string;
    /** Caption next to a full-page shot on wide screens, where hovering pans it */
    panHint: string;
    /** "{site} — {page} ({device}, {theme})" alt text for shots without their own */
    alt: string;
    pages: Record<PageKey, string>;
  };
  caseStudy: {
    read: string;
    back: string;
    role: string;
    period: string;
    stack: string;
    problem: string;
    built: string;
    outcome: string;
    parts: string;
    more: string;
  };
};

export type SiteContent = {
  meta: { title: string; description: string; ogAlt: string };
  person: {
    name: string;
    /** Arabic name on the EN site and vice-versa — used for JSON-LD alternateName */
    alternateName: string;
    jobTitle: string;
    headerTagline: string;
    location: string;
  };
  hero: {
    badge: string;
    eyebrow: string;
    title: string;
    lead: string;
    ctaWork: string;
    ctaContact: string;
    panelKicker: string;
    panelLead: string;
    panelCards: { title: string; detail: string }[];
    panelLink: string;
    /** Facts row under the hero; `{n}` in a value is the number of case studies */
    stats: { value: string; label: string }[];
    /** Controls of the rotating screens: group label, "Show {name}", pause / play */
    slides: { label: string; show: string; pause: string; play: string };
  };
  about: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
  };
  skills: {
    kicker: string;
    title: string;
    description: string;
    tiers: { name: string; items: string }[];
    domain: {
      kicker: string;
      title: string;
      lead: string;
      bullets: { title: string; body: string }[];
    };
    extras?: { label: string; items: { name: string; detail: string }[] };
  };
  experience: {
    kicker: string;
    title: string;
    description: string;
    items: Record<ExperienceId, ExperienceCopy>;
  };
  work: {
    kicker: string;
    title: string;
    description: string;
    earlierTitle: string;
    earlierDescription: string;
  };
  contact: {
    kicker: string;
    title: string;
    description: string;
    emailCta: string;
    backToWork: string;
    footerNote: string;
  };
  projects: Record<ProjectSlug, ProjectCopy>;
  ui: UiStrings;
};
