import type { Metadata } from "next";
import { LOCALES, LANGUAGE_TAGS, isLocale } from "@/i18n/config";
import { SITE } from "@/lib/site";

export function pageMetadata(locale: string, path: string, metadata: Metadata): Metadata {
  const language = isLocale(locale) ? locale : "en";
  const url = `/${language}${path}`;
  return {
    ...metadata,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(LOCALES.map((loc) => [LANGUAGE_TAGS[loc], `/${loc}${path}`])),
    },
    openGraph: {
      siteName: SITE.name,
      type: "website",
      ...(typeof metadata.title === "string" ? { title: metadata.title } : {}),
      ...(metadata.description ? { description: metadata.description } : {}),
      ...metadata.openGraph,
      url,
    },
  };
}
