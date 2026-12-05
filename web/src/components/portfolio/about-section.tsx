"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { SiteContent } from "@/content/types";
import { containerStagger, itemBlurUp, viewport } from "@/lib/motion-presets";

export function AboutSection({ index, about }: { index: string; about: SiteContent["about"] }) {
  const reduce = useReducedMotion();

  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-[var(--border)] py-24 md:py-32">
      <div className="mx-auto grid grid-cols-1 max-w-6xl gap-12 px-4 md:px-6 lg:grid-cols-12 lg:gap-16">
        <motion.div
          variants={containerStagger(reduce, 0.08, 0)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
        >
          <motion.p
            variants={itemBlurUp(reduce)}
            className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)]"
          >
            <span dir="ltr" className="text-[var(--accent)]">
              {index}
            </span>
            <span aria-hidden className="h-px w-8 bg-[var(--border-strong)]" />
            {about.eyebrow}
          </motion.p>
          <motion.h2
            id="about-title"
            variants={itemBlurUp(reduce)}
            className="mt-5 text-balance font-display text-3xl font-semibold tracking-[-0.025em] text-[var(--foreground)] md:text-[2.6rem] md:leading-[1.1] rtl:leading-snug"
          >
            {about.headline}
          </motion.h2>
        </motion.div>

        <motion.div
          variants={containerStagger(reduce, 0.12, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="space-y-6 lg:col-span-7"
        >
          {about.paragraphs.map((text, i) => (
            <motion.p
              key={i}
              variants={itemBlurUp(reduce)}
              className={
                i === 0
                  ? "text-pretty text-xl leading-relaxed text-[var(--foreground)] md:text-[1.4rem] md:leading-[1.55]"
                  : "text-pretty leading-relaxed text-[var(--muted)] md:text-lg"
              }
            >
              {text}
            </motion.p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
