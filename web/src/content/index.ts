import "server-only";
import { localePath, type Locale } from "@/i18n/config";
import { formatPeriod } from "@/lib/format";
import { ar } from "@/content/ar";
import { en } from "@/content/en";
import { experienceMeta } from "@/content/experience";
import manifest from "@/content/media.generated.json";
import { projectMeta } from "@/content/projects";
import type {
  ExperienceView,
  MediaManifest,
  MediaView,
  ProjectCardView,
  ProjectCopy,
  ProjectMeta,
  ProjectSlug,
  SiteContent,
} from "@/content/types";

const dictionaries: Record<Locale, SiteContent> = { en, ar };
const media = manifest as MediaManifest;

export function getContent(lang: Locale): SiteContent {
  return dictionaries[lang];
}

const fill = (template: string, vars: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? "");

function mediaFor(lang: Locale, meta: ProjectMeta, title: string): MediaView[] {
  const c = dictionaries[lang];
  const alt = c.projects[meta.slug].mediaAlt ?? {};
  const g = c.ui.gallery;
  return (media[meta.slug] ?? []).map((m, i) => {
    const group = meta.parts?.find((p) => p.id === m.part)?.name ?? m.site ?? m.host ?? title;
    const pageLabel = m.page ? (g.pages as Record<string, string>)[m.page] : undefined;
    return {
      ...m,
      group,
      pageLabel,
      alt:
        alt[m.id] ??
        fill(g.alt, {
          site: group,
          page: pageLabel ?? String(i + 1),
          device: g[m.device],
          theme: g[m.scheme],
        }),
    };
  });
}

export type ProjectView = ProjectMeta &
  ProjectCopy & { href: string; period: string; media: MediaView[] };

export function getProject(lang: Locale, slug: string): ProjectView | undefined {
  const meta = projectMeta.find((p) => p.slug === slug);
  if (!meta) return undefined;
  const c = dictionaries[lang];
  const copy = c.projects[meta.slug];
  return {
    ...meta,
    ...copy,
    href: localePath(lang, `/work/${meta.slug}/`),
    period: formatPeriod(lang, meta.start, meta.end, c.ui.present),
    media: mediaFor(lang, meta, copy.title),
  };
}

/** First desktop product screen (light first), else any desktop still, else a video poster. */
export function coverOf(list: MediaView[]): MediaView | undefined {
  // List order is the capture order (product screens first); a sign-in page never makes a good cover.
  const stills = list.filter((m) => m.type !== "video" && m.device === "desktop");
  const product = stills.filter((m) => m.page !== "sign-in");
  return (
    product.find((m) => m.scheme === "light") ??
    product[0] ??
    stills[0] ??
    list.find((m) => m.type === "video")
  );
}

export function screenCount(list: MediaView[]): number {
  return new Set(list.map((m) => (m.page ? `${m.group}|${m.page}` : m.id))).size;
}

/** The three screens layered in the hero: a full page, a dark app screen and a phone. */
/**
 * Hero slides, one product each: the 360 suite, Comply360, the SkyApps website and Trio Travel (website + portal).
 * Ids are English shots; on the Arabic site the `-ar` twin is used where one exists.
 */
const HERO_SLIDES: { slug: ProjectSlug; part?: string; main: string; side: string; phone: string }[] = [
  { slug: "comply360", part: "360-technologies", main: "eco-home-desktop-light", side: "comply-home-desktop-light", phone: "eco-home-mobile-light" },
  { slug: "comply360", part: "comply360", main: "comply-home-desktop-light", side: "comply-product-menu-desktop-light", phone: "comply-home-mobile-light" },
  { slug: "skyapps-website", main: "sky-home-desktop-light", side: "sky-solutions-desktop-light", phone: "sky-home-mobile-light" },
  { slug: "etolv-tourism-erp", main: "etolv-trio-travel-desktop-light", side: "et-home-desktop-light", phone: "etolv-home-mobile-light" },
];

/** `eco-home-desktop-light` → `eco-ar-desktop-light`; others gain `-ar` before the device. */
const arTwin = (id: string) =>
  id.startsWith("eco-home-") ? id.replace("eco-home-", "eco-ar-") : id.replace(/-(desktop|mobile)-/, "-ar-$1-");

export function getHeroSlides(lang: Locale) {
  return HERO_SLIDES.flatMap((s) => {
    const p = getProject(lang, s.slug)!;
    const pick = (id: string) =>
      (lang === "ar" ? p.media.find((m) => m.id === arTwin(id)) : undefined) ?? p.media.find((m) => m.id === id);
    const main = pick(s.main);
    if (!main) return [];
    const label = (s.part && p.parts?.find((x) => x.id === s.part)?.name) || p.title;
    return [{ key: `${s.slug}:${s.part ?? ""}`, label, href: p.href, main, side: pick(s.side), phone: pick(s.phone) }];
  });
}

export type HeroSlide = ReturnType<typeof getHeroSlides>[number];

export function getProjectCards(lang: Locale): ProjectCardView[] {
  return projectMeta.map((meta) => {
    const p = getProject(lang, meta.slug)!;
    return {
      slug: p.slug,
      kind: p.kind,
      title: p.title,
      org: p.org,
      summary: p.summary,
      stack: p.stack,
      links: p.links,
      badge: p.badge,
      period: p.period,
      href: p.href,
      cover: coverOf(p.media),
      screenCount: screenCount(p.media),
      parts: p.parts?.map(({ id, name }) => ({ id, name })),
    };
  });
}

export function getExperience(lang: Locale): ExperienceView[] {
  const c = dictionaries[lang];
  return experienceMeta.map((meta) => ({
    ...meta,
    ...c.experience.items[meta.id],
    period: formatPeriod(lang, meta.start, meta.end, c.ui.present),
    projectLinks: meta.projects.map((slug) => ({
      title: c.projects[slug].title,
      href: localePath(lang, `/work/${slug}/`),
    })),
  }));
}

export const projectSlugs = projectMeta.map((p) => p.slug);
