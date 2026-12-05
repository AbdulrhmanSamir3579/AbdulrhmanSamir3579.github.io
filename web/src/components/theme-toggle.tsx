"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/i18n/locale-provider";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const subscribeNoop = () => () => {};

export function ThemeToggle() {
  const { ui } = useLocale();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const reduce = useReducedMotion();
  // false during SSR/static HTML, true once hydrated — avoids a theme-icon mismatch
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <span className="btn-icon inline-flex h-9 w-9 items-center justify-center rounded-full" />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <motion.button
      type="button"
      aria-label={isDark ? ui.themeToLight : ui.themeToDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="btn-icon inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--foreground)]"
    >
      <motion.span
        key={theme}
        initial={reduce ? false : { rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="inline-flex"
      >
        {isDark ? (
          <Sun className="h-4 w-4 text-amber-300" aria-hidden />
        ) : (
          <Moon className="h-4 w-4 text-slate-700" aria-hidden />
        )}
      </motion.span>
    </motion.button>
  );
}
