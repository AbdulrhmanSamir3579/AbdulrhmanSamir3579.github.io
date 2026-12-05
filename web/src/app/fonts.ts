import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";

/** Latin text and display type. */
export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/** Labels, indexes and numbers. */
export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Applied on `ar` only; not preloaded so `/en/` never fetches Arabic glyphs. */
export const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});
