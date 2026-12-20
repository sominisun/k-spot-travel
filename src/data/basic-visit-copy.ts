import type { Locale } from "@/i18n/config";
import translations from "./l10n/basic-visits.json";
import expanded from "./moving-pachinko-visits.json";

export type BasicVisitCopy = typeof translations.ko.guides.vincenzo & {
  choiceTitle?: string;
  choiceHelp?: string;
  placeCopy?: { why: string; screen: string; decision: string; hours: string; badge: string }[];
};
export function getLocalizedBasicCopy(slug: "vincenzo" | "winter-sonata" | "moving" | "pachinko", locale: Exclude<Locale, "en">): BasicVisitCopy {
  return slug === "moving" || slug === "pachinko" ? expanded[locale][slug] : translations[locale].guides[slug];
}
