"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { ExperienceView, SiteContent } from "@/content/types";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { containerStagger, itemBlurUp, itemRise, viewport } from "@/lib/motion-presets";

type Props = {
  index: string;
  copy: Pick<SiteContent["experience"], "kicker" | "title" | "description">;
  items: ExperienceView[];
};

export function ExperienceSection({ index, copy, items }: Props) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const fillLine = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-t border-[var(--border)] bg-[var(--surface)] py-24 md:py-32 dark:bg-[color-mix(in_srgb,var(--surface)_55%,var(--background))]"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="experience-title"
          index={index}
          kicker={copy.kicker}
          title={copy.title}
          description={copy.description}
        />

        <ol ref={listRef} className="relative mt-16 ps-8 md:mt-20 md:ps-12">
          <span aria-hidden className="absolute bottom-3 start-[5px] top-3 w-px bg-[var(--border-strong)]" />
          <motion.span
            aria-hidden
            style={{ scaleY: reduce ? 1 : fillLine }}
            className="absolute bottom-3 start-[5px] top-3 w-px origin-top bg-[var(--accent)]"
          />

          {items.map((job) => (
            <motion.li
              key={job.id}
              variants={containerStagger(reduce, 0.08, 0)}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="relative grid grid-cols-1 gap-6 border-b border-[var(--border)] py-10 first:pt-2 last:border-0 last:pb-2 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-14"
            >
              <span
                aria-hidden
                className="absolute -start-8 top-12 h-[11px] w-[11px] rounded-full border-2 border-[var(--accent)] bg-[var(--background)] md:-start-12 [li:first-child>&]:top-4"
              />
              <motion.div variants={itemBlurUp(reduce)} className="md:sticky md:top-28 md:self-start">
                <p className="font-mono text-xs text-[var(--accent)]">{job.period}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--foreground)]">
                  {job.url ? (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-text-muted inline-flex items-center gap-1"
                    >
                      {job.org}
                      <ArrowUpRight className="h-4 w-4 text-[var(--subtle)] rtl:-scale-x-100" aria-hidden />
                    </a>
                  ) : (
                    job.org
                  )}
                </h3>
                <ul className="mt-1.5 space-y-0.5 text-sm text-[var(--foreground)]">
                  {job.roles.map((role) => (
                    <li key={role}>{role}</li>
                  ))}
                </ul>
                <p className="mt-1 text-sm text-[var(--muted)]">{job.location}</p>
              </motion.div>

              <motion.div variants={itemRise(reduce)}>
                <ul className="space-y-3.5 text-[0.95rem] leading-relaxed text-[var(--muted)]">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-[var(--accent)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {job.projectLinks.length ? (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {job.projectLinks.map((p) => (
                      <Link
                        key={p.href}
                        href={p.href}
                        className="btn-secondary group inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                      >
                        {p.title}
                        <ArrowRight className="nudge h-3.5 w-3.5 text-[var(--accent)] rtl:-scale-x-100" aria-hidden />
                      </Link>
                    ))}
                  </div>
                ) : null}
              </motion.div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
