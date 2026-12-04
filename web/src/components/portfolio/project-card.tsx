"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { ProjectCardView } from "@/content/types";
import { BrowserFrame, PanningShot } from "@/components/portfolio/screen-frame";
import { ProjectLinks, StackChips } from "@/components/portfolio/project-links";
import { fill, useLocale } from "@/i18n/locale-provider";
import { containerStagger, itemBlurUp, itemScreen, viewport } from "@/lib/motion-presets";

/** Shown until real screenshots land in `media.generated.json`. */
function ProjectCover({ title, org }: { title: string; org: string }) {
  return (
    <div className="bg-glow relative flex aspect-[16/10] w-full flex-col justify-end overflow-hidden bg-[var(--surface-2)] p-6">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
      <p className="relative font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">{org}</p>
      <p className="relative mt-2 font-display text-2xl font-semibold text-[var(--foreground)]">{title}</p>
    </div>
  );
}

/** Framed cover that scrolls through the captured page on hover; links to the case study. */
export function ProjectPreview({
  project,
  sizes,
  className = "",
}: {
  project: ProjectCardView;
  sizes: string;
  className?: string;
}) {
  const { ui } = useLocale();
  const cover = project.cover;
  return (
    <Link
      href={project.href}
      tabIndex={-1}
      aria-hidden
      className={`group card-lift relative block rounded-xl ${className}`}
    >
      <BrowserFrame host={cover?.host}>
        {cover ? (
          <PanningShot media={cover} aspect={16 / 10} mode="hover" sizes={sizes} />
        ) : (
          <ProjectCover title={project.title} org={project.org} />
        )}
      </BrowserFrame>
      {project.screenCount > 1 ? (
        <span className="glass-surface pointer-events-none absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[var(--foreground)] shadow-[var(--shadow-sm)]">
          <Layers className="h-3 w-3 text-[var(--accent)]" aria-hidden />
          {fill(ui.gallery.count, { n: project.screenCount })}
        </span>
      ) : null}
    </Link>
  );
}

/** Featured project: a large preview beside the text, alternating sides down the page. */
export function ProjectCard({ project, index }: { project: ProjectCardView; index: number }) {
  const reduce = useReducedMotion();
  const { ui } = useLocale();
  const flip = index % 2 === 1;

  return (
    <motion.article
      variants={containerStagger(reduce, 0.1, 0)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      aria-labelledby={`project-${project.slug}`}
      className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
    >
      <motion.div variants={itemScreen(reduce)} className={`lg:col-span-7 ${flip ? "lg:order-last" : ""}`}>
        <ProjectPreview project={project} sizes="(min-width: 1024px) 640px, 100vw" />
      </motion.div>

      <motion.div variants={itemBlurUp(reduce)} className="lg:col-span-5">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--muted)]">
          <span dir="ltr" className="font-mono text-xs text-[var(--accent)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-medium text-[var(--foreground)]">{project.org}</span>
          <span aria-hidden className="text-[var(--subtle)]">
            /
          </span>
          <span>{project.period}</span>
          {project.badge ? (
            <span className="rounded-full border border-[var(--border-strong)] px-2 py-px text-xs text-[var(--foreground)]">
              {ui.badges[project.badge]}
            </span>
          ) : null}
        </p>

        <h3
          id={`project-${project.slug}`}
          className="mt-4 text-balance font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)] md:text-[2rem] md:leading-tight"
        >
          <Link href={project.href} className="link-text-muted">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 text-pretty leading-relaxed text-[var(--muted)]">{project.summary}</p>

        {project.parts?.length ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.parts.map((part) => (
              <li key={part.id} dir="ltr">
                <Link
                  href={`${project.href}#${part.id}`}
                  className="btn-secondary inline-flex rounded-full px-3 py-1 text-xs font-semibold"
                >
                  {part.name}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-5">
          <StackChips stack={project.stack} />
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link
            href={project.href}
            className="btn-primary inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold"
          >
            {ui.caseStudy.read}
            <ArrowRight className="nudge h-4 w-4 rtl:-scale-x-100" aria-hidden />
          </Link>
          <ProjectLinks links={project.links} />
        </div>
      </motion.div>
    </motion.article>
  );
}
