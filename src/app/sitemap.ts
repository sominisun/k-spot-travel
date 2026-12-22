import type { MetadataRoute } from "next";
import { DEFAULT_LOCALE, PUBLISHED_LOCALES, LANGUAGE_TAGS } from "@/i18n/config";
import { allArticles, allRestaurants, allRoutes, allShows, allSpots } from "@/lib/data";
import { SITE } from "@/lib/site";
import { getKoreaLens } from "@/data/korea-lens";
import { placeDecisionReview } from "@/data/place-decision-review";
import { restaurantReview } from "@/data/restaurant-review";
import { ROUTE_EDITED_AT } from "@/lib/route-review";
import { getLegal } from "@/i18n/legal";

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

  // Only dates the pages themselves show as reviewed or updated; pages without one carry no lastmod.
  const reviewed = new Map<string, string | undefined>([
    ["/about", getLegal("en").about.editor?.updated],
    ...allShows.map((s): [string, string | undefined] => [`/shows/${s.slug}`, getKoreaLens(s.slug)?.lastEditorialReview]),
    ...allSpots.map((s): [string, string | undefined] => [`/spots/${s.slug}`, placeDecisionReview(s.slug)?.checkedAt ?? s.checkedAt]),
    ...allRoutes.map((r): [string, string | undefined] => [`/routes/${r.slug}`, ROUTE_EDITED_AT]),
    ...allRestaurants.map((r): [string, string | undefined] => [`/food/${r.slug}`, restaurantReview(r.slug, "en").checkedAt]),
    ...allArticles.map((a): [string, string | undefined] => [`/guide/${a.slug}`, a.updated]),
  ]);

  // A list page changes when one of its detail pages does; the home page when anything does.
  const latest = (prefix: string) => [...reviewed].filter(([path, date]) => path.startsWith(prefix) && /^\d{4}-\d{2}-\d{2}$/.test(date ?? "")).map(([, date]) => date as string).sort().at(-1);
  for (const section of ["/shows", "/spots", "/routes", "/food", "/guide"]) reviewed.set(section, latest(`${section}/`));
  reviewed.set("", latest("/"));

  const dynamicPaths = [
    ...allShows.map((s) => `/shows/${s.slug}`),
    ...allSpots.map((s) => `/spots/${s.slug}`),
    ...allRoutes.map((r) => `/routes/${r.slug}`),
    ...allRestaurants.map((r) => `/food/${r.slug}`),
    ...allArticles.map((a) => `/guide/${a.slug}`),
  ];

  return [...new Set([...staticPaths, ...dynamicPaths])].flatMap((path) => PUBLISHED_LOCALES.map((locale) => ({
    url: `${SITE.url}/${locale}${path}`,
    ...(/^\d{4}-\d{2}-\d{2}$/.test(reviewed.get(path) ?? "") ? { lastModified: reviewed.get(path) } : {}),
    alternates: {
      languages: {
        ...Object.fromEntries(PUBLISHED_LOCALES.map((loc) => [LANGUAGE_TAGS[loc], `${SITE.url}/${loc}${path}`])),
        "x-default": `${SITE.url}/${DEFAULT_LOCALE}${path}`,
      },
    },
  })));
}
