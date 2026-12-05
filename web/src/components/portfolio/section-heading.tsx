"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { containerStagger, itemBlurUp, viewport } from "@/lib/motion-presets";

/** Numbered section intro: "01 — Kicker", a large title, an optional lead and an optional aside (links). */
export function SectionHeading({
  index,
  kicker,
  title,
  description,
  aside,
  id,
}: {
  index: string;
  kicker: string;
  title: string;
  description?: string;
  aside?: ReactNode;
  /** id for the h2, so the section can be labelled by it */
  id?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={containerStagger(reduce, 0.08, 0)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end"
    >
      <div className="max-w-3xl">
        <motion.p
          variants={itemBlurUp(reduce)}
          className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)]"
        >
          <span dir="ltr" className="text-[var(--accent)]">
            {index}
          </span>
          <span aria-hidden className="h-px w-8 bg-[var(--border-strong)]" />
          {kicker}
        </motion.p>
        <motion.h2
          id={id}
          variants={itemBlurUp(reduce)}
          className="mt-5 text-balance font-display text-3xl font-semibold tracking-[-0.025em] text-[var(--foreground)] md:text-5xl md:leading-[1.05] rtl:leading-snug rtl:md:leading-tight"
        >
          {title}
        </motion.h2>
        {description ? (
          <motion.p
            variants={itemBlurUp(reduce)}
            className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-[var(--muted)] md:text-lg"
          >
            {description}
          </motion.p>
        ) : null}
      </div>
      {aside ? <motion.div variants={itemBlurUp(reduce)}>{aside}</motion.div> : null}
    </motion.div>
  );
}
