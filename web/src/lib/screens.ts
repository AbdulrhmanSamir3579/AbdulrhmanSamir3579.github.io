import type { MediaView } from "@/content/types";

export type ScreenPrefs = {
  device: MediaView["device"];
  scheme: MediaView["scheme"];
  lang: "en" | "ar";
};

/** One page of a site, with every device / theme / language capture of it. */
export type ScreenPage = { key: string; label?: string; variants: MediaView[] };

export function pagesOf(list: MediaView[]): ScreenPage[] {
  const map = new Map<string, ScreenPage>();
  for (const m of list) {
    const key = m.page ? `${m.group}|${m.page}` : m.id;
    const page = map.get(key) ?? { key, label: m.pageLabel, variants: [] };
    page.variants.push(m);
    map.set(key, page);
  }
  return [...map.values()];
}

/** Variant closest to the viewer's choices: device first, then theme, then language. */
export function pick(page: ScreenPage, prefs: ScreenPrefs): MediaView {
  let best = page.variants[0];
  let bestScore = -1;
  for (const v of page.variants) {
    const score =
      (v.device === prefs.device ? 4 : 0) +
      (v.scheme === prefs.scheme ? 2 : 0) +
      ((v.lang ?? prefs.lang) === prefs.lang ? 1 : 0);
    if (score > bestScore) {
      best = v;
      bestScore = score;
    }
  }
  return best;
}
