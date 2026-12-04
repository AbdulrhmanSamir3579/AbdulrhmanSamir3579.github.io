"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Images } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { itemBlurUp, itemRise, itemScreen, viewport } from "@/lib/motion-presets";
import { SHOW_GROUP_EVENT } from "@/components/portfolio/project-media-gallery";

const kinds = { fade: itemBlurUp, rise: itemRise, screen: itemScreen };

/** Scroll reveal for server-rendered sections. */
export function Reveal({
  children,
  className,
  kind = "fade",
}: {
  children: ReactNode;
  className?: string;
  kind?: keyof typeof kinds;
}) {
  const reduce = useReducedMotion();
  const variants = kinds[kind](reduce);
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Switches the case-study gallery to a suite product and scrolls to it. */
export function ShowScreensButton({ group, label }: { group: string; label: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent(SHOW_GROUP_EVENT, { detail: group }));
        document.getElementById("screens")?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
      }}
      className="btn-secondary inline-flex h-9 items-center gap-2 rounded-full px-4 text-xs font-semibold"
    >
      <Images className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden />
      {label}
    </button>
  );
}
