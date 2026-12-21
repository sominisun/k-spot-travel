export const LOCALES = ["en", "ja", "zh-hant", "zh", "ko", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
/** Locales served and indexed. The rest stay in the code and redirect to English in next.config.ts. */
export const PUBLISHED_LOCALES: readonly Locale[] = ["en"];

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  ko: "한국어",
  ja: "日本語",
  zh: "简体中文",
  "zh-hant": "繁體中文",
  es: "Español",
};

export const LANGUAGE_TAGS: Record<Locale, string> = {
  en: "en", ko: "ko", ja: "ja", zh: "zh-Hans", "zh-hant": "zh-Hant", es: "es",
};

export function isLocale(v: string): v is Locale {
  return (LOCALES as readonly string[]).includes(v);
}

/** Locale-prefixed path helper — every internal link goes through this. */
export function l(locale: Locale, path: string): string {
  return `/${locale}${path === "/" ? "" : path}` || `/${locale}`;
}
