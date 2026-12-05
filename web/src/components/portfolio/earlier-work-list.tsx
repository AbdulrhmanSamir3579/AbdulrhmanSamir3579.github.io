"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { ProjectCardView } from "@/content/types";
import { ProjectPreview } from "@/components/portfolio/project-card";
import { ProjectLinks, StackChips } from "@/components/portfolio/project-links";
import { useLocale } from "@/i18n/locale-provider";
import { containerStagger, itemRise, viewport } from "@/lib/motion-presets";

export function EarlierWorkList({ projects }: { projects: ProjectCardView[] }) {
  const reduce = useReducedMotion();
  const { ui } = useLocale();

  return (
    <motion.ul
      variants={containerStagger(reduce, 0.1, 0.04)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-3"
    >
      {projects.map((p) => (
        <motion.li key={p.slug} variants={itemRise(reduce)} className="flex flex-col">
          <ProjectPreview project={p} sizes="(min-width: 768px) 360px, 100vw" />
          <p className="mt-6 text-xs text-[var(--muted)]">
            <span className="font-medium text-[var(--foreground)]">{p.org}</span>
            <span aria-hidden className="mx-2 text-[var(--subtle)]">
              /
            </span>
            {p.period}
          </p>
          <h4 className="mt-2 text-lg font-semibold tracking-tight text-[var(--foreground)]">
            <Link href={p.href} className="link-text-muted">
              {p.title}
            </Link>
          </h4>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">{p.summary}</p>
          <div className="mt-4">
            <StackChips stack={p.stack} />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href={p.href} className="link-text inline-flex items-center gap-1.5 text-sm font-semibold">
              {ui.caseStudy.read}
              <ArrowRight className="nudge h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />
            </Link>
            <ProjectLinks links={p.links} />
          </div>
        </motion.li>
      ))}
    </motion.ul>
  );
}
