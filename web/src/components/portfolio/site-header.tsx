"use client";

import Link from "next/link";
import { FileDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/portfolio/language-switcher";
import { profile } from "@/content/profile";
import { localePath } from "@/i18n/config";
import { useLocale } from "@/i18n/locale-provider";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Section ids in page order — the header highlights the one in view. */
const SECTIONS = ["work", "experience", "skills", "about", "contact"] as const;
type SectionId = (typeof SECTIONS)[number];

function useActiveSection(enabled: boolean): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        const best = [...visible.entries()].sort((a, b) => b[1] - a[1])[0];
        setActive(best && best[1] > 0 ? (best[0] as SectionId) : null);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.01, 0.25, 0.5, 1] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return enabled ? active : null;
}

export function SiteHeader({ name, tagline }: { name: string; tagline: string }) {
  const { lang, ui } = useLocale();
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const home = localePath(lang, "/");
  const onHome = pathname === home || pathname === home.slice(0, -1);
  const active = useActiveSection(onHome);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // The header also renders on case-study pages, so section links point at the home page.
  const nav = SECTIONS.map((id) => ({ id, href: `${home}#${id}`, label: ui.nav[id] }));

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-[var(--accent-contrast)]"
      >
        {ui.skipToContent}
      </a>
      <div
        className={`relative mx-auto max-w-6xl rounded-2xl border transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled || open
            ? "glass-surface border-[var(--border)] shadow-[var(--shadow-md)]"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between gap-4 px-3 py-2.5 md:px-4">
          <Link href={home} className="group flex items-center gap-3 rounded-xl" aria-label={ui.homeAria}>
            <span className="flex h-9 w-9 items-center justify-center rounded-[0.7rem] bg-[var(--foreground)] font-mono text-[13px] font-bold text-[var(--background)] transition-transform duration-300 group-hover:-rotate-6">
              {profile.monogram}
            </span>
            <span className="hidden flex-col sm:flex">
              <span className="text-sm font-semibold leading-tight text-[var(--foreground)]">{name}</span>
              <span className="text-xs text-[var(--muted)]">{tagline}</span>
            </span>
          </Link>

          <nav aria-label={ui.nav.home} className="hidden items-center lg:flex">
            <ul className="flex items-center gap-0.5">
              {nav.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id} className="relative">
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden
                        className="absolute inset-0 rounded-full bg-[var(--surface-2)] ring-1 ring-[var(--border)]"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                      />
                    ) : null}
                    <Link
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={`link-nav-muted relative block rounded-full px-3.5 py-1.5 text-sm font-medium ${
                        isActive ? "text-[var(--foreground)]" : "text-[var(--muted)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <a
              href={profile.cv}
              download
              className="btn-primary hidden h-9 items-center gap-2 rounded-full px-4 text-[13px] font-semibold md:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden />
              {ui.downloadCv}
            </a>
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              type="button"
              className="btn-icon inline-flex h-9 w-9 items-center justify-center rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? ui.closeMenu : ui.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.nav
              id="mobile-nav"
              aria-label={ui.nav.home}
              initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-[var(--border)] lg:hidden"
            >
              <ul className="flex flex-col p-2">
                {nav.map((item, i) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-4 rounded-xl px-3 py-3 text-base font-medium text-[var(--foreground)] hover:bg-[var(--surface-2)]"
                    >
                      <span dir="ltr" className="font-mono text-xs text-[var(--subtle)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="mt-1 border-t border-[var(--border)] pt-2">
                  <a
                    href={profile.cv}
                    download
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium text-[var(--foreground)] hover:bg-[var(--surface-2)]"
                  >
                    <FileDown className="h-4 w-4 text-[var(--accent)]" aria-hidden />
                    {ui.downloadCv}
                  </a>
                </li>
              </ul>
            </motion.nav>
          ) : null}
        </AnimatePresence>

        {/* Reading progress */}
        <motion.span
          aria-hidden
          style={{ scaleX: reduce ? scrollYProgress : progress }}
          className={`absolute inset-x-4 bottom-0 h-px origin-left bg-[var(--accent)] transition-opacity duration-300 rtl:origin-right ${
            scrolled ? "opacity-70" : "opacity-0"
          }`}
        />
      </div>
    </header>
  );
}
