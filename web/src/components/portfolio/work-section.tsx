"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { ProjectCardView, SiteContent } from "@/content/types";
import { ProjectCard } from "@/components/portfolio/project-card";
import { EarlierWorkList } from "@/components/portfolio/earlier-work-list";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { itemBlurUp, viewport } from "@/lib/motion-presets";

type Props = {
  index: string;
  work: SiteContent["work"];
  featured: ProjectCardView[];
  earlier: ProjectCardView[];
};

export function WorkSection({ index, work, featured, earlier }: Props) {
  const reduce = useReducedMotion();

  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-[var(--border)] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading id="work-title" index={index} kicker={work.kicker} title={work.title} description={work.description} />

        <div className="mt-16 space-y-24 md:mt-20 md:space-y-32">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        {earlier.length ? (
          <div className="mt-28 border-t border-[var(--border)] pt-16 md:mt-36">
            <motion.div
              variants={itemBlurUp(reduce)}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="max-w-2xl"
            >
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{work.earlierTitle}</h3>
              <p className="mt-3 text-[var(--muted)]">{work.earlierDescription}</p>
            </motion.div>
            <EarlierWorkList projects={earlier} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
