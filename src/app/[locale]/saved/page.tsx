import type { Metadata } from "next";
import { localeParams, resolveLocale } from "@/lib/page-utils";
import { allRestaurants, allRoutes, allSpots } from "@/lib/data";
import { lRoute, lSpot } from "@/lib/localize";
import { SectionHeading } from "@/components/ui";
import { SavedClient, type SavedItem } from "./SavedClient";
import { KOREA_LENSES } from "@/data/korea-lens";

export function generateStaticParams() {
  return localeParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await resolveLocale(params);
  return { title: dict.saved.title };
}

const lSpotWith = (locale: Parameters<typeof lSpot>[1]) => (s: Parameters<typeof lSpot>[0]) =>
  lSpot(s, locale);

export default async function SavedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await resolveLocale(params);

  const catalog: SavedItem[] = [
    ...KOREA_LENSES.flatMap((lens) => lens.choices.map((choice) => ({
      id: `lens:${lens.slug}:${choice.id}`,
      title: `${lens.title.split(" — ")[0]} — ${choice.label}`,
      sub: `Korea Lens · ${choice.durationLabel}`,
      href: `/shows/${lens.slug}`,
    }))),
    ...allSpots.map(lSpotWith(locale)).map((s) => ({
      id: `spot:${s.slug}`,
      title: s.name,
      sub: s.area,
      href: `/spots/${s.slug}`,
    })),
    ...allRoutes.map((r) => lRoute(r, locale)).map((r) => ({
      id: `route:${r.slug}`,
      title: r.title,
      sub: `${r.days}d · ${r.city}`,
      href: `/routes/${r.slug}`,
    })),
    ...allRestaurants.map((r) => ({
      id: `food:${r.slug}`,
      title: r.name,
      sub: r.cuisine,
      href: `/food/${r.slug}`,
    })),
  ];

  return (
    <main className="editorial-index-page">
      <header className="editorial-index-hero">
        <p className="editorial-index-kicker">MY FIELD FILE · SAVED ON THIS DEVICE</p>
        <SectionHeading title={dict.saved.title} as="h1" />
        <p>{dict.saved.sub}</p>
      </header>
      <div className="editorial-index-body editorial-saved-body">
        <SavedClient locale={locale} dict={dict} catalog={catalog} />
      </div>
    </main>
  );
}
