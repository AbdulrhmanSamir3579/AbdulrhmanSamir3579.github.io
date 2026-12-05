"use client";

import { useEffect, useRef, useSyncExternalStore, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { MediaView } from "@/content/types";
import { pick, type ScreenPage, type ScreenPrefs } from "@/lib/screens";
import { useDirSign, useLocale } from "@/i18n/locale-provider";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { easeOutExpo } from "@/lib/motion-presets";

type Props = {
  open: boolean;
  pages: ScreenPage[];
  index: number;
  prefs: ScreenPrefs;
  onIndex: (i: number) => void;
  onClose: () => void;
  /** Where focus goes on close when the element that opened the dialog is gone. */
  fallbackFocus?: () => HTMLElement | null;
};

const subscribeNoop = () => () => {};

/** Full-page viewer: the whole capture at full resolution, scrolled in a modal dialog. */
export function ScreenLightbox({ open, pages, index, prefs, onIndex, onClose, fallbackFocus }: Props) {
  const { ui } = useLocale();
  const reduce = useReducedMotion();
  const sign = useDirSign();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  // Portals can't hydrate: render only once mounted on the client.
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const page = pages[index];
  const item: MediaView | undefined = page ? pick(page, prefs) : undefined;

  // Lock page scroll, move focus in, and give it back to the opener on close.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      root.style.overflow = prev;
      if (opener?.isConnected) opener.focus();
      else requestAnimationFrame(() => fallbackFocus?.()?.focus());
    };
    // fallbackFocus is read only on close; re-running this effect for a new closure would steal focus.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [item?.id]);

  const go = (delta: number) => {
    if (pages.length < 2) return;
    onIndex((pages.length + index + delta) % pages.length);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(sign);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-sign);
    } else if (e.key === "Tab" && dialogRef.current) {
      // Keep focus inside the dialog.
      const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>("button, [tabindex='0']")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && item ? (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={item.alt}
          onKeyDown={onKeyDown}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col bg-[color-mix(in_srgb,#05060a_88%,transparent)] text-white backdrop-blur-md"
        >
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 md:px-6">
            <p className="min-w-0 flex-1 truncate text-sm font-medium">
              <span dir="ltr" className="me-2 font-mono text-xs text-white/60">
                {item.host}
              </span>
              {page?.label}
            </p>
            {pages.length > 1 ? (
              <>
                <p dir="ltr" className="hidden font-mono text-xs text-white/60 sm:block">
                  {index + 1} / {pages.length}
                </p>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={ui.gallery.prev}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 hover:bg-white/10"
                >
                  <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={ui.gallery.next}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 hover:bg-white/10"
                >
                  <ChevronRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                </button>
              </>
            ) : null}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={ui.gallery.close}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-black hover:bg-white/85"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <div
            ref={bodyRef}
            tabIndex={0}
            aria-label={ui.gallery.scrollHint}
            className="frame-scroll flex-1 overflow-y-auto px-3 py-6 md:px-8 md:py-10"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, transition: { duration: reduce ? 0.15 : 0.45, ease: easeOutExpo } }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                className={`mx-auto overflow-hidden rounded-lg bg-white shadow-2xl ${
                  item.device === "mobile" ? "max-w-[420px] rounded-[1.75rem] border-[6px] border-[#16181d]" : "max-w-[1440px]"
                }`}
              >
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    poster={item.poster}
                    aria-label={item.alt}
                    controls
                    autoPlay={!reduce}
                    muted
                    loop
                    playsInline
                    className="block w-full bg-black"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    decoding="async"
                    className="block h-auto w-full"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
