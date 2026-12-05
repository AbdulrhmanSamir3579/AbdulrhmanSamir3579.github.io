"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Monitor,
  Moon,
  Play,
  Smartphone,
  Sun,
} from "lucide-react";
import type { MediaView } from "@/content/types";
import { BrowserFrame, PhoneFrame } from "@/components/portfolio/screen-frame";
import { ScreenLightbox } from "@/components/portfolio/screen-lightbox";
import { fill, useDirSign, useLocale } from "@/i18n/locale-provider";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { easeOutExpo } from "@/lib/motion-presets";
import { pagesOf, pick, type ScreenPrefs } from "@/lib/screens";

/** Event the case study's part sections fire to switch the gallery to their site. */
export const SHOW_GROUP_EVENT = "screens:show-group";

type Device = MediaView["device"];
type Scheme = MediaView["scheme"];
type Lang = ScreenPrefs["lang"];
type Prefs = ScreenPrefs;

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string; icon?: ReactNode }[];
  onChange: (v: T) => void;
}) {
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-0.5">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={`relative inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold transition-colors ${
              active ? "text-[var(--foreground)]" : "text-[var(--muted)] hover:text-[var(--foreground)]"
            }`}
          >
            {active ? (
              <motion.span
                layoutId={`seg-${id}`}
                aria-hidden
                className="absolute inset-0 rounded-full bg-[var(--surface)] shadow-[var(--shadow-sm)] ring-1 ring-[var(--border)]"
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 38 }}
              />
            ) : null}
            <span className="relative inline-flex items-center gap-1.5">
              {o.icon}
              {o.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Width / height of the stage window on mouse and trackpad devices. */
const STAGE_ASPECT = 16 / 10;
const PHONE_ASPECT = 9 / 18.5;

/**
 * CSS vars for a full-page shot taller than the window: how far to glide and for how long
 * (slower than the cards, so the page can be read on the way down). Undefined when it fits.
 */
function panVars(item: MediaView, aspect: number): CSSProperties | undefined {
  if (!item.fullPage) return undefined;
  const visible = 1 / aspect / (item.height / item.width);
  if (visible >= 0.98) return undefined;
  const screens = 1 / visible;
  return {
    "--stage-aspect": String(aspect),
    "--shot-to": `${(-(1 - visible) * 100).toFixed(2)}%`,
    "--shot-dur": `${Math.min(28, Math.max(4, screens * 1.8)).toFixed(1)}s`,
  } as CSSProperties;
}

/** The shot inside its frame. Touch screens scroll inside it; mouse and trackpad pan full pages on hover. */
function Stage({ item, onExpand, expandLabel }: { item: MediaView; onExpand: () => void; expandLabel: string }) {
  const { ui } = useLocale();
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [item.id]);

  if (item.type === "video") {
    return (
      <BrowserFrame host={item.host}>
        <video
          key={item.src}
          src={item.src}
          poster={item.poster}
          aria-label={item.alt}
          width={item.width}
          height={item.height}
          controls
          muted
          loop
          playsInline
          preload="none"
          className="block aspect-[16/10] w-full bg-black object-contain"
        />
      </BrowserFrame>
    );
  }

  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={item.preview ?? item.src}
      srcSet={item.preview ? `${item.preview} 800w, ${item.src} ${item.width}w` : undefined}
      sizes={item.preview ? "(min-width: 1024px) 1000px, 100vw" : undefined}
      alt={item.alt}
      width={item.width}
      height={item.height}
      decoding="async"
      draggable={false}
      className="block h-auto w-full select-none"
    />
  );

  const expand = (
    <button
      type="button"
      onClick={onExpand}
      data-expand
      aria-label={expandLabel}
      title={expandLabel}
      className="glass-surface absolute end-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--foreground)] shadow-[var(--shadow-md)] transition-transform hover:scale-105"
    >
      <Maximize2 className="h-4 w-4" aria-hidden />
    </button>
  );

  if (item.device === "mobile") {
    const phonePan = panVars(item, PHONE_ASPECT);
    return (
      <div className="relative flex justify-center">
        <PhoneFrame className="w-[min(300px,74vw)]">
          <div
            ref={scroller}
            tabIndex={item.fullPage ? 0 : -1}
            aria-label={item.fullPage ? ui.gallery.scrollHint : undefined}
            style={phonePan}
            className={`frame-scroll max-h-[min(66vh,600px)] overflow-y-auto ${phonePan ? "stage-window group" : ""}`}
          >
            {phonePan ? <div className="shot-pan">{img}</div> : img}
          </div>
        </PhoneFrame>
        {expand}
      </div>
    );
  }

  // Mouse / trackpad: a fixed window the full page glides through on hover or focus (globals.css `.stage-window`).
  // Touch screens keep the scrollable frame.
  const pan = panVars(item, STAGE_ASPECT);
  return (
    <div className="relative">
      <BrowserFrame host={item.host}>
        <div
          ref={scroller}
          tabIndex={item.fullPage ? 0 : -1}
          aria-label={item.fullPage ? ui.gallery.scrollHint : undefined}
          style={pan}
          className={`frame-scroll max-h-[62vw] overflow-hidden md:max-h-[min(72vh,760px)] md:overflow-y-auto ${pan ? "stage-window group" : ""}`}
        >
          {pan ? <div className="shot-pan">{img}</div> : img}
        </div>
      </BrowserFrame>
      {expand}
    </div>
  );
}

/**
 * Case-study gallery. Shots are grouped by site (suite part or host), then by page; the viewer picks
 * device, theme and page language where a page was captured more than one way.
 */
export function ProjectMediaGallery({ title, media }: { title: string; media: MediaView[] }) {
  const { lang, ui } = useLocale();
  const reduce = useReducedMotion();
  const sign = useDirSign();
  const railRef = useRef<HTMLUListElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const groups = useMemo(() => [...new Set(media.map((m) => m.group))], [media]);
  const [group, setGroup] = useState(groups[0] ?? "");
  const [prefs, setPrefs] = useState<Prefs>({ device: "desktop", scheme: "light", lang });
  const [pageIndex, setPageIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const pages = useMemo(() => pagesOf(media.filter((m) => m.group === group)), [media, group]);
  const index = Math.min(pageIndex, Math.max(0, pages.length - 1));
  const page = pages[index];
  const item = page ? pick(page, prefs) : undefined;

  const go = useCallback(
    (delta: number) => {
      if (pages.length < 2) return;
      setPageIndex((i) => (pages.length + Math.min(i, pages.length - 1) + delta) % pages.length);
    },
    [pages.length]
  );

  const selectGroup = useCallback((g: string) => {
    setGroup(g);
    setPageIndex(0);
  }, []);

  // Part sections below the gallery ask for their site.
  useEffect(() => {
    const onShow = (e: Event) => {
      const g = (e as CustomEvent<string>).detail;
      if (groups.includes(g)) selectGroup(g);
    };
    window.addEventListener(SHOW_GROUP_EVENT, onShow);
    return () => window.removeEventListener(SHOW_GROUP_EVENT, onShow);
  }, [groups, selectGroup]);

  // Keep the active page in view in the rail.
  useEffect(() => {
    const el = railRef.current?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!el || !railRef.current) return;
    const rail = railRef.current;
    const left = el.offsetLeft - rail.clientWidth / 2 + el.clientWidth / 2;
    rail.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, [index, group, reduce]);

  if (!page || !item) return null;

  const variants = page.variants;
  const has = <K extends keyof Prefs>(k: K) => new Set(variants.map((v) => v[k] ?? lang)).size > 1;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (lightbox) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(sign);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-sign);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={fill(ui.gallery.region, { title })}
      onKeyDown={onKeyDown}
    >
      {/* Sites + switches */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {groups.length > 1 ? (
          <div role="group" aria-label={ui.gallery.sitesLabel} className="no-scrollbar -mx-1 flex max-w-full gap-1 overflow-x-auto px-1">
            {groups.map((g) => {
              const active = g === group;
              return (
                <button
                  key={g}
                  type="button"
                  dir="ltr"
                  aria-pressed={active}
                  onClick={() => selectGroup(g)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                    active
                      ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                      : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
        ) : (
          <p dir="ltr" className="font-mono text-xs text-[var(--muted)]">
            {group}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          {has("device") ? (
            <Segmented<Device>
              label={ui.gallery.deviceLabel}
              value={item.device}
              onChange={(device) => setPrefs((p) => ({ ...p, device }))}
              options={[
                { value: "desktop", label: ui.gallery.desktop, icon: <Monitor className="h-3.5 w-3.5" aria-hidden /> },
                { value: "mobile", label: ui.gallery.mobile, icon: <Smartphone className="h-3.5 w-3.5" aria-hidden /> },
              ]}
            />
          ) : null}
          {has("scheme") ? (
            <Segmented<Scheme>
              label={ui.gallery.themeLabel}
              value={item.scheme}
              onChange={(scheme) => setPrefs((p) => ({ ...p, scheme }))}
              options={[
                { value: "light", label: ui.gallery.light, icon: <Sun className="h-3.5 w-3.5" aria-hidden /> },
                { value: "dark", label: ui.gallery.dark, icon: <Moon className="h-3.5 w-3.5" aria-hidden /> },
              ]}
            />
          ) : null}
          {has("lang") ? (
            <Segmented<Lang>
              label={ui.gallery.langLabel}
              value={item.lang ?? lang}
              onChange={(l) => setPrefs((p) => ({ ...p, lang: l }))}
              options={[
                { value: "en", label: ui.gallery.langEn },
                { value: "ar", label: ui.gallery.langAr },
              ]}
            />
          ) : null}
        </div>
      </div>

      {/* Stage */}
      <div
        ref={stageRef}
        className="relative mt-4 overflow-hidden rounded-[var(--radius-bento)] border border-[var(--border)] bg-[var(--surface-2)] p-3 sm:p-5 md:p-8"
      >
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={item.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: reduce ? 0.15 : 0.5, ease: easeOutExpo } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="relative"
          >
            <Stage item={item} onExpand={() => setLightbox(true)} expandLabel={ui.gallery.expand} />
          </motion.div>
        </AnimatePresence>

        {pages.length > 1 ? (
          <>
            <button
              type="button"
              aria-label={ui.gallery.prev}
              onClick={() => go(-1)}
              className="glass-surface absolute start-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[var(--foreground)] shadow-[var(--shadow-md)] transition-transform hover:scale-105 sm:inline-flex md:start-3"
            >
              <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
            </button>
            <button
              type="button"
              aria-label={ui.gallery.next}
              onClick={() => go(1)}
              className="glass-surface absolute end-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[var(--foreground)] shadow-[var(--shadow-md)] transition-transform hover:scale-105 sm:inline-flex md:end-3"
            >
              <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
            </button>
          </>
        ) : null}
      </div>

      {/* Caption */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="font-medium text-[var(--foreground)]">
          {page.label ?? item.alt}
          {item.fullPage ? (
            <span className="ms-2 hidden text-xs font-normal text-[var(--muted)] md:inline">
              · <span className="when-fine-pointer">{ui.gallery.panHint}</span>
              <span className="when-touch">{ui.gallery.scrollHint}</span>
            </span>
          ) : null}
        </p>
        <p dir="ltr" className="font-mono text-xs text-[var(--muted)]">
          {String(index + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}
        </p>
      </div>

      {/* Page rail */}
      {pages.length > 1 ? (
        <ul
          ref={railRef}
          aria-label={ui.gallery.pagesLabel}
          className="no-scrollbar -mx-1 mt-4 flex gap-3 overflow-x-auto px-1 pb-2"
        >
          {pages.map((pg, i) => {
            const v = pick(pg, prefs);
            const active = i === index;
            return (
              <li key={pg.key} aria-current={active ? "true" : undefined} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setPageIndex(i)}
                  aria-label={pg.label ?? fill(ui.gallery.showSlide, { n: i + 1 })}
                  aria-pressed={active}
                  className="group block w-32 text-start sm:w-36"
                >
                  <span
                    className={`relative block aspect-[16/10] overflow-hidden rounded-lg border bg-[var(--surface-2)] transition-[border-color,box-shadow,opacity] ${
                      active
                        ? "border-[var(--accent)] shadow-[0_0_0_3px_var(--accent-soft)]"
                        : "border-[var(--border)] opacity-75 group-hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={v.thumb ?? v.poster ?? v.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full ${v.device === "mobile" ? "object-contain" : "object-cover object-top"}`}
                    />
                    {v.type === "video" ? (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <Play className="h-4 w-4 fill-white text-white" aria-hidden />
                      </span>
                    ) : null}
                  </span>
                  <span
                    className={`mt-1.5 block truncate text-xs ${active ? "font-semibold text-[var(--foreground)]" : "text-[var(--muted)]"}`}
                  >
                    {pg.label ?? String(i + 1)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}

      <ScreenLightbox
        open={lightbox}
        pages={pages}
        index={index}
        prefs={prefs}
        onIndex={setPageIndex}
        onClose={() => setLightbox(false)}
        // The shot may have changed inside the lightbox, which remounts the stage and its expand button.
        fallbackFocus={() => stageRef.current?.querySelector<HTMLElement>("[data-expand]") ?? null}
      />
    </div>
  );
}
