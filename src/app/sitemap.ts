import type { MetadataRoute } from "next";
import { LOCALES, LANGUAGE_TAGS } from "@/i18n/config";
import { allArticles, allRestaurants, allRoutes, allShows, allSpots } from "@/lib/data";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/shows",
    "/spots",
    "/map",
    "/routes",
    "/editions",
    "/editions/old-seoul-on-screen",
    "/food",
    "/beauty",
    "/guide",
    "/planner",
    "/pricing",
    "/quiz",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  const dynamicPaths = [
    ...allShows.map((s) => `/shows/${s.slug}`),
    ...allSpots.map((s) => `/spots/${s.slug}`),
    ...allRoutes.map((r) => `/routes/${r.slug}`),
    ...allRestaurants.map((r) => `/food/${r.slug}`),
    ...allArticles.map((a) => `/guide/${a.slug}`),
  ];

  return [...new Set([...staticPaths, ...dynamicPaths])].flatMap((path) => LOCALES.map((locale) => ({
    url: `${SITE.url}/${locale}${path}`,
    alternates: {
      languages: Object.fromEntries(
        LOCALES.map((loc) => [LANGUAGE_TAGS[loc], `${SITE.url}/${loc}${path}`]),
      ),
    },
  })));
}
