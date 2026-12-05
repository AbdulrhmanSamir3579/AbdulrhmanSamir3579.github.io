"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { SiteContent } from "@/content/types";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { containerStagger, itemRise, viewport } from "@/lib/motion-presets";

export function SkillsSection({ index, skills }: { index: string; skills: SiteContent["skills"] }) {
  const reduce = useReducedMotion();

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-[var(--border)] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="skills-title"
          index={index}
          kicker={skills.kicker}
          title={skills.title}
          description={skills.description}
        />

        <motion.div
          variants={containerStagger(reduce, 0.07, 0.04)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-12"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {skills.tiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                variants={itemRise(reduce)}
                className={`surface card-lift flex flex-col rounded-[var(--radius-bento)] p-6 ${
                  i === 0 && skills.tiers.length % 2 === 1 ? "sm:col-span-2" : ""
                }`}
              >
                <h3 className="flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  {tier.name}
                </h3>
                <p
                  className={`mt-4 leading-relaxed text-[var(--foreground)] ${
                    i === 0 ? "text-lg font-medium tracking-tight md:text-xl" : "text-[0.95rem]"
                  }`}
                >
                  {tier.items}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={itemRise(reduce)}
            className="inverted relative overflow-hidden rounded-[var(--radius-bento)] bg-[var(--foreground)] p-7 text-[var(--background)] md:p-9 lg:col-span-5"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -end-24 -top-24 h-64 w-64 rounded-full bg-[var(--accent)] opacity-25 blur-3xl"
            />
            <p className="relative font-mono text-xs font-medium uppercase tracking-[0.16em] opacity-70">
              {skills.domain.kicker}
            </p>
            <h3 className="relative mt-4 text-balance font-display text-2xl font-semibold leading-snug tracking-tight md:text-[1.75rem]">
              {skills.domain.title}
            </h3>
            <p className="relative mt-3 text-sm leading-relaxed opacity-75 md:text-base">{skills.domain.lead}</p>
            <ul className="relative mt-7 space-y-5 border-t border-current/15 pt-7">
              {skills.domain.bullets.map((b, i) => (
                <li key={b.title} className="flex gap-4">
                  <span dir="ltr" className="mt-0.5 font-mono text-xs opacity-50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{b.title}</p>
                    <p className="mt-1 text-sm leading-relaxed opacity-70">{b.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {skills.extras && skills.extras.items.length > 0 ? (
            <motion.div variants={itemRise(reduce)} className="surface rounded-[var(--radius-bento)] p-7 md:p-9 lg:col-span-12">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
                {skills.extras.label}
              </h3>
              <ul className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
                {skills.extras.items.map((item) => (
                  <li key={item.name}>
                    <p className="font-semibold text-[var(--foreground)]">{item.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
