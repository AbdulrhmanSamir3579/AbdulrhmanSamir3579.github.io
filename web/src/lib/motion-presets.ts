import type { Variants } from "framer-motion";

/** Ease-out curve used for reveals: quick start, long soft landing. */
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

/** Parent-only stagger: does not fade the container (avoids flashing whole headings). */
export function containerStagger(
  reduce: boolean,
  stagger = 0.08,
  delay = 0.05
): Variants {
  return {
    hidden: {},
    show: {
      transition: reduce
        ? { staggerChildren: 0, delayChildren: 0 }
        : { staggerChildren: stagger, delayChildren: delay },
    },
  };
}

/**
 * Reduced variants reset every property the full variants animate: the static HTML is rendered
 * with motion on (see use-reduced-motion.ts), so leftover blur/offsets must be cleared explicitly.
 */
const settled = { y: 0, x: 0, scale: 1, filter: "blur(0px)" } as const;

function reduced(): Variants {
  return {
    hidden: { opacity: 0, ...settled },
    show: { opacity: 1, ...settled, transition: { duration: 0.2 } },
  };
}

/** Default section reveal: fade, rise and a touch of focus. */
export function itemBlurUp(reduce: boolean): Variants {
  if (reduce) return reduced();
  return {
    hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: easeOutExpo },
    },
  };
}

/** Cards and list rows: a slightly longer rise, no blur (cheaper on big surfaces). */
export function itemRise(reduce: boolean): Variants {
  if (reduce) return reduced();
  return {
    hidden: { opacity: 0, y: 36 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: easeOutExpo },
    },
  };
}

/** Large screenshots: rise with a small scale-up. */
export function itemScreen(reduce: boolean): Variants {
  if (reduce) return reduced();
  return {
    hidden: { opacity: 0, y: 48, scale: 0.97 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 1.1, ease: easeOutExpo },
    },
  };
}

/** Words of a heading: each word slides up from under a clip line. */
export function itemWord(reduce: boolean): Variants {
  if (reduce) return reduced();
  return {
    hidden: { opacity: 0, y: "0.6em" },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: easeOutExpo },
    },
  };
}

export const viewport = {
  once: true,
  margin: "0px 0px -12% 0px",
  amount: 0.15,
} as const;
