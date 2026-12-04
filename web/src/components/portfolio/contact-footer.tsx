"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { profile } from "@/content/profile";
import type { SiteContent } from "@/content/types";
import { localePath } from "@/i18n/config";
import { useLocale } from "@/i18n/locale-provider";
import { containerStagger, itemBlurUp, viewport } from "@/lib/motion-presets";

type Props = { index?: string; contact: SiteContent["contact"]; name: string; year: number };

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

/** `year` comes from the server so the static HTML and hydration agree. */
export function ContactFooter({ index, contact, name, year }: Props) {
  const reduce = useReducedMotion();
  const { lang, ui } = useLocale();

  const channels = [
    { href: profile.linkedin, label: "LinkedIn", icon: <LinkedInIcon /> },
    { href: profile.github, label: "GitHub", icon: <GitHubIcon /> },
  ];

  return (
    <footer id="contact" aria-labelledby="contact-title" className="border-t border-[var(--border)] pb-10 pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          variants={containerStagger(reduce, 0.09, 0)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="inverted relative overflow-hidden rounded-[1.75rem] bg-[var(--foreground)] px-6 py-14 text-[var(--background)] md:px-14 md:py-20"
        >
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -end-20 h-80 w-80 rounded-full bg-[var(--accent)] opacity-30 blur-3xl" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_60%_80%_at_100%_100%,#000,transparent)]"
          />

          <motion.p
            variants={itemBlurUp(reduce)}
            className="relative flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] opacity-70"
          >
            {index ? <span dir="ltr">{index}</span> : null}
            {index ? <span aria-hidden className="h-px w-8 bg-current opacity-40" /> : null}
            {contact.kicker}
          </motion.p>
          <motion.h2
            id="contact-title"
            variants={itemBlurUp(reduce)}
            className="relative mt-6 max-w-3xl text-balance font-display text-4xl font-semibold tracking-[-0.03em] md:text-6xl md:leading-[1.02] rtl:leading-tight"
          >
            {contact.title}
          </motion.h2>
          <motion.p variants={itemBlurUp(reduce)} className="relative mt-6 max-w-2xl text-pretty leading-relaxed opacity-75 md:text-lg">
            {contact.description}
          </motion.p>

          <motion.div variants={itemBlurUp(reduce)} className="relative mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="btn-accent inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold"
            >
              <Mail className="h-4 w-4" aria-hidden />
              {contact.emailCta}
            </a>
            <a
              href={profile.cv}
              download
              className="inline-flex h-12 items-center gap-2 rounded-full border border-current/25 px-6 text-sm font-semibold transition-colors hover:bg-current/10"
            >
              <FileDown className="h-4 w-4" aria-hidden />
              {ui.downloadCv}
            </a>
          </motion.div>

          <motion.ul
            variants={itemBlurUp(reduce)}
            className="relative mt-12 flex flex-col gap-4 border-t border-current/15 pt-8 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-8"
          >
            <li>
              <a href={`mailto:${profile.email}`} dir="ltr" className="inline-flex items-center gap-2 font-medium opacity-90 hover:opacity-100 hover:underline">
                {profile.email}
              </a>
            </li>
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100"
                >
                  {c.icon}
                  {c.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 rtl:-scale-x-100" aria-hidden />
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 text-xs text-[var(--muted)] sm:flex-row">
          <p>
            © {year} {name} · {contact.footerNote}
          </p>
          <Link href={`${localePath(lang, "/")}#work`} className="link-text-muted font-medium">
            {contact.backToWork}
          </Link>
        </div>
      </div>
    </footer>
  );
}
