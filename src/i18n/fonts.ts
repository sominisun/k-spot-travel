import type { Locale } from "./config";

/** Paperlogy and Pretendard are self-hosted in globals.css. */
export const FONT_VARS = "";

/** html class that maps --fd/--fb to the right family per locale (see globals.css). */
export function localeClass(locale: Locale): string {
  return `loc-${locale}`;
}
