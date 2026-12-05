import type { CSSProperties, ReactNode } from "react";
import type { MediaAsset } from "@/content/types";

/** Browser chrome around a desktop shot: traffic lights and the address it was captured from. */
export function BrowserFrame({
  host,
  children,
  className = "",
  compact = false,
}: {
  host?: string;
  children: ReactNode;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow-lg)] ${className}`}
    >
      <div
        dir="ltr"
        className={`flex items-center gap-3 border-b border-[var(--border)] bg-[var(--surface-2)] ${compact ? "px-2.5 py-1.5" : "px-3.5 py-2"}`}
      >
        <span aria-hidden className="flex gap-1.5">
          <span className={`rounded-full bg-[#ff5f57] ${compact ? "h-2 w-2" : "h-2.5 w-2.5"}`} />
          <span className={`rounded-full bg-[#febc2e] ${compact ? "h-2 w-2" : "h-2.5 w-2.5"}`} />
          <span className={`rounded-full bg-[#28c840] ${compact ? "h-2 w-2" : "h-2.5 w-2.5"}`} />
        </span>
        {host ? (
          <span
            className={`mx-auto max-w-[65%] truncate rounded-md bg-[var(--surface)] px-3 text-center font-mono text-[var(--muted)] ${compact ? "py-px text-[9px]" : "py-0.5 text-[11px]"}`}
          >
            {host}
          </span>
        ) : null}
        <span aria-hidden className={compact ? "w-8" : "w-[42px]"} />
      </div>
      {children}
    </div>
  );
}

/** Phone bezel for mobile shots. */
export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative rounded-[2.1rem] border border-[var(--border-strong)] bg-[#0b0d10] p-[6px] shadow-[var(--shadow-lg)] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[1.7rem] bg-black">
        <span
          aria-hidden
          className="absolute start-1/2 top-1.5 z-10 h-[14px] w-[32%] -translate-x-1/2 rounded-full bg-[#0b0d10] rtl:translate-x-1/2"
        />
        {children}
      </div>
    </div>
  );
}

type PanMode = "hover" | "loop" | "none";

/**
 * A screenshot in a fixed-ratio window. Full-page shots taller than the window glide from top to
 * bottom on hover (`hover`, needs a `.group` ancestor) or on a slow loop (`loop`); CSS turns both
 * off for reduced motion. `aspect` is width / height of the window.
 */
export function PanningShot({
  media,
  aspect,
  mode = "hover",
  alt = "",
  sizes = "(min-width: 1024px) 640px, 100vw",
  eager = false,
  className = "",
}: {
  media: Pick<MediaAsset, "src" | "preview" | "width" | "height" | "fullPage" | "type" | "poster">;
  aspect: number;
  mode?: PanMode;
  alt?: string;
  sizes?: string;
  eager?: boolean;
  className?: string;
}) {
  const src = media.type === "video" ? (media.poster ?? media.src) : media.src;
  // Window height as a share of the image's height (both measured at the same width).
  const visible = (1 / aspect) / (media.height / media.width);
  const pans = media.type !== "video" && mode !== "none" && visible < 0.98;
  const screens = 1 / visible;
  const style = pans
    ? ({
        "--shot-to": `${(-(1 - visible) * 100).toFixed(2)}%`,
        "--shot-dur": `${Math.min(16, Math.max(3, screens * 1.1)).toFixed(1)}s`,
        ...(mode === "loop" ? { "--shot-dur": `${Math.min(40, Math.max(14, screens * 3)).toFixed(1)}s` } : {}),
      } as CSSProperties)
    : undefined;

  return (
    <div className={`relative w-full overflow-hidden bg-[var(--surface-2)] ${className}`} style={{ aspectRatio: aspect }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={media.preview ?? src}
        srcSet={media.preview ? `${media.preview} 800w, ${src} ${media.width}w` : undefined}
        sizes={media.preview ? sizes : undefined}
        alt={alt}
        width={media.width}
        height={media.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        style={style}
        className={
          pans
            ? `absolute inset-x-0 top-0 h-auto w-full select-none ${mode === "loop" ? "shot-loop" : "shot-pan"}`
            : "absolute inset-0 h-full w-full select-none object-cover object-top"
        }
      />
    </div>
  );
}
