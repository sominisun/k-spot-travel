import type { Locale } from "@/i18n/config";

export const EDITION_PDF_FILES: Record<Locale, string> = {
  en: "old-seoul-on-screen-trip-edition-v1.3-en.pdf",
  ko: "old-seoul-on-screen-trip-edition-v1.3-ko.pdf",
  ja: "old-seoul-on-screen-trip-edition-v1.3-ja.pdf",
  zh: "old-seoul-on-screen-trip-edition-v1.3-zh.pdf",
  "zh-hant": "old-seoul-on-screen-trip-edition-v1.3-zh-hant.pdf",
  es: "old-seoul-on-screen-trip-edition-v1.3-es.pdf",
};

export const EDITION_PDF_LANGUAGE_LABEL: Record<Locale, string> = {
  en: "PDF language · all six editions included",
  ko: "PDF 언어 · 6개 언어판 모두 포함",
  ja: "PDFの言語 · 全6言語版を含む",
  zh: "PDF语言 · 包含全部6种语言版本",
  "zh-hant": "PDF語言・包含全部6種語言版本",
  es: "Idioma del PDF · incluye las seis versiones",
};
