"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowRight, FileDown, Pause, Play } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { TechMarquee } from "@/components/portfolio/tech-marquee";
import { BrowserFrame, PanningShot, PhoneFrame } from "@/components/portfolio/screen-frame";
import { profile } from "@/content/profile";
import type { MediaView, SiteContent } from "@/content/types";
import { fill, useLocale } from "@/i18n/locale-provider";
import {
  containerStagger,
  easeOutExpo,
  itemBlurUp,
  itemRise,
  itemScreen,
  itemWord,
  viewport,
} from "@/lib/motion-presets";

/** One project in the hero (from `getHeroSlides`). */
type Slide = { key: string; label: string; href: string; main: MediaView; side?: MediaView; phone?: MediaView };
type SlideStrings = SiteContent["hero"]["slides"];

/** One layer of the screen stack: drifts with the pointer by `depth` px. */
function Layer({
  x,
  y,
  depth,
  className,
  children,
  reduce,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  depth: number;
  className: string;
  children: React.ReactNode;
  reduce: boolean;
}) {
  const tx = useTransform(x, (v) => v * depth);
  const ty = useTransform(y, (v) => v * depth);
  return (
    <motion.div variants={itemScreen(reduce)} className={className}>
      <motion.div style={reduce ? undefined : { x: tx, y: ty }}>{children}</motion.div>
    </motion.div>
  );
}

/** How long each project stays in the hero before the next one rotates in. */
const SLIDE_MS = 7000;

function ScreenStack({ slides, reduce, strings }: { slides: Slide[]; reduce: boolean; strings: SlideStrings }) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 80, damping: 20 });
  const y = useSpring(py, { stiffness: 80, damping: 20 });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [changed, setChanged] = useState(false);

  // Rotate unless motion is reduced, the visitor paused it, or the pointer is on the screens (so the hover pan can play).
  const rotating = slides.length > 1 && !reduce && !paused && !hovering;
  useEffect(() => {
    if (!rotating) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setChanged(true);
      setIndex((i) => (i + 1) % slides.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [rotating, slides.length, index]);

  // Warm the next slide's images so it doesn't fade in empty.
  useEffect(() => {
    const next = slides[(index + 1) % slides.length];
    if (!next || next === slides[index]) return;
    for (const m of [next.main, next.side, next.phone]) {
      if (!m) continue;
      const img = new Image();
      img.src = m.preview ?? (m.type === "video" ? (m.poster ?? m.src) : m.src);
    }
  }, [index, slides]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
    setHovering(false);
  };
  const show = (i: number) => {
    setChanged(true);
    setIndex(i);
  };

  const slide = slides[index];
  if (!slide) return null;
  const { main, side, phone } = slide;

  return (
    <div className="mx-auto w-full max-w-[560px] lg:max-w-none">
      <div
        ref={ref}
        aria-hidden
        onPointerMove={onMove}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerLeave={onLeave}
        className="relative aspect-[1.08] w-full"
      >
        <AnimatePresence>
          <motion.div
            key={slide.key}
            variants={containerStagger(reduce, 0.12, changed ? 0.05 : 0.25)}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            className="absolute inset-0"
          >
            <Layer x={x} y={y} depth={-10} reduce={reduce} className="group absolute end-0 top-0 w-[86%]">
              <BrowserFrame host={main.host} compact>
                <PanningShot media={main} aspect={16 / 10.5} mode="hover" eager sizes="(min-width: 1024px) 480px, 80vw" />
              </BrowserFrame>
            </Layer>
            {side ? (
              <Layer x={x} y={y} depth={16} reduce={reduce} className="absolute bottom-[6%] start-0 w-[58%]">
                <BrowserFrame host={side.host} compact>
                  <PanningShot media={side} aspect={16 / 10} mode="none" eager sizes="(min-width: 1024px) 320px, 55vw" />
                </BrowserFrame>
              </Layer>
            ) : null}
            {phone ? (
              <Layer x={x} y={y} depth={26} reduce={reduce} className="absolute bottom-0 end-[5%] w-[27%]">
                <PhoneFrame>
                  <PanningShot media={phone} aspect={9 / 19} mode="loop" eager sizes="160px" />
                </PhoneFrame>
              </Layer>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      {slides.length > 1 ? (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <div role="group" aria-label={strings.label} className="flex items-center">
            {slides.map((s, i) => (
              <button
                key={s.key}
                type="button"
                onClick={() => show(i)}
                aria-label={fill(strings.show, { name: s.label })}
                aria-pressed={i === index}
                className="group/dot inline-flex h-6 items-center px-1"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-6 bg-[var(--accent)]"
                      : "w-1.5 bg-[var(--border-strong)] group-hover/dot:bg-[var(--muted)]"
                  }`}
                />
              </button>
            ))}
          </div>
          <Link href={slide.href} className="link-text-muted inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--foreground)]">
            {slide.label}
            <ArrowRight className="nudge h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />
          </Link>
          {!reduce ? (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? strings.play : strings.pause}
              title={paused ? strings.play : strings.pause}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              {paused ? <Play className="h-3 w-3" aria-hidden /> : <Pause className="h-3 w-3" aria-hidden />}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function Hero({
  hero,
  name,
  slides,
  caseCount,
}: {
  hero: SiteContent["hero"];
  name: string;
  slides: Slide[];
  caseCount: number;
}) {
  const reduce = useReducedMotion();
  const { ui } = useLocale();
  const { scrollY } = useScroll();
  const fade = useTransform(scrollY, [0, 500], reduce ? [1, 1] : [1, 0.25]);
  const lift = useTransform(scrollY, [0, 600], reduce ? [0, 0] : [0, -36]);
  const words = name.split(" ");

  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -top-24 opacity-70" />
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 -top-24" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 md:px-6 md:pb-24 md:pt-20">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10">
          <motion.div
            style={{ opacity: fade, y: lift }}
            variants={containerStagger(reduce, 0.08, 0.05)}
            initial="hidden"
            animate="show"
          >
            <motion.p
              variants={itemBlurUp(reduce)}
              className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] py-1.5 pe-3.5 ps-2.5 text-xs font-medium text-[var(--muted)] shadow-[var(--shadow-sm)]"
            >
              <span aria-hidden className="relative flex h-2 w-2 shrink-0">
                {!reduce && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                )}
                <span className="relative h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <span className="truncate">{hero.badge}</span>
            </motion.p>

            <motion.p
              variants={itemBlurUp(reduce)}
              className="mt-8 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]"
            >
              {hero.eyebrow}
            </motion.p>

            <h1 className="mt-4 font-display text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.04em] text-[var(--foreground)] sm:text-6xl lg:text-[4.6rem] rtl:leading-[1.2]">
              <motion.span variants={containerStagger(reduce, 0.07, 0)} className="block">
                {words.map((word, i) => (
                  <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <motion.span variants={itemWord(reduce)} className="inline-block pe-[0.22em]">
                      {word}
                    </motion.span>
                  </span>
                ))}
              </motion.span>
              <motion.span
                variants={itemBlurUp(reduce)}
                className="mt-4 block max-w-[20ch] text-balance text-[1.6rem] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--muted)] sm:text-[2rem] lg:text-[2.25rem] rtl:leading-snug"
              >
                {hero.title}
              </motion.span>
            </h1>

            <motion.p
              variants={itemBlurUp(reduce)}
              className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-[var(--muted)] md:text-[1.0625rem]"
            >
              {hero.lead}
            </motion.p>

            <motion.div variants={itemBlurUp(reduce)} className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="#work"
                className="btn-primary group inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold"
              >
                {hero.ctaWork}
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
              </Link>
              <Link
                href="#contact"
                className="btn-secondary inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold"
              >
                {hero.ctaContact}
                <ArrowRight className="nudge h-4 w-4 rtl:-scale-x-100" aria-hidden />
              </Link>
              <a
                href={profile.cv}
                download
                className="link-text-muted inline-flex h-12 items-center gap-2 px-3 text-sm font-semibold text-[var(--foreground)]"
              >
                <FileDown className="h-4 w-4 text-[var(--accent)]" aria-hidden />
                {ui.downloadCv}
              </a>
            </motion.div>

            <motion.dl
              variants={itemBlurUp(reduce)}
              className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-[var(--border)] border-y border-[var(--border)] rtl:divide-x-reverse"
            >
              {hero.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end gap-1 px-3 py-4 first:ps-0 sm:px-5">
                  <dt className="text-xs leading-snug text-[var(--muted)]">{s.label}</dt>
                  <dd className="font-display text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
                    {fill(s.value, { n: caseCount })}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <ScreenStack slides={slides} reduce={reduce} strings={hero.slides} />
        </div>

        {/* What I focus on */}
        <motion.div
          variants={containerStagger(reduce, 0.1, 0)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-20 md:mt-28"
        >
          <motion.div
            variants={itemBlurUp(reduce)}
            className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-5"
          >
            <div>
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
                {hero.panelKicker}
              </h2>
              <p className="mt-2 text-[var(--muted)]">{hero.panelLead}</p>
            </div>
            <Link href="#skills" className="link-text inline-flex items-center gap-1.5 text-sm font-semibold">
              {hero.panelLink}
              <ArrowRight className="nudge h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />
            </Link>
          </motion.div>
          <ul className="grid grid-cols-1 md:grid-cols-3">
            {hero.panelCards.map((card, i) => (
              <motion.li key={card.title} variants={itemRise(reduce)} className="relative py-7 md:pe-8 md:[&:not(:first-child)]:ps-8 md:[&:not(:first-child)]:border-s md:[&:not(:first-child)]:border-[var(--border)]">
                <span dir="ltr" className="font-mono text-xs text-[var(--subtle)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-[var(--foreground)]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{card.detail}</p>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 1, ease: easeOutExpo }}
          className="mt-10 border-t border-[var(--border)] pt-8"
        >
          <TechMarquee />
        </motion.div>
      </div>
    </section>
  );
}
