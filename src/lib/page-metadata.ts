import type { Metadata } from "next";
import { DEFAULT_LOCALE, PUBLISHED_LOCALES, LANGUAGE_TAGS, isLocale } from "@/i18n/config";
import { SITE } from "@/lib/site";
import { SECTION_SEO_TITLES, fitDescription, fitTitle } from "@/lib/seo";

export function pageMetadata(locale: string, path: string, metadata: Metadata): Metadata {
  const language = isLocale(locale) ? locale : "en";
  const url = `/${language}${path}`;
  const text = typeof metadata.title === "string" ? (language === "en" && SECTION_SEO_TITLES[path]) || metadata.title : undefined;
  const description = metadata.description ? fitDescription(metadata.description) : undefined;
  return {
    ...metadata,
    ...(text ? { title: fitTitle(text) } : {}),
    ...(description ? { description } : {}),
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(PUBLISHED_LOCALES.map((loc) => [LANGUAGE_TAGS[loc], `/${loc}${path}`])), "x-default": `/${DEFAULT_LOCALE}${path}` },
    },
    openGraph: {
      siteName: SITE.name,
      type: "website",
      ...(text ? { title: text } : {}),
      ...(description ? { description } : {}),
      ...metadata.openGraph,
      url,
    },
  };
}
