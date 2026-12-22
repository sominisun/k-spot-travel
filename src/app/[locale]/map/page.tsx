import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { localeParams, resolveLocale } from "@/lib/page-utils";
import { allShows, allSpots, geoOf, showsAtSpot } from "@/lib/data";
import { lShow, lSpot } from "@/lib/localize";
import { SectionHeading } from "@/components/ui";
import { MapExplorer, type MapSpot } from "./MapExplorer";

export function generateStaticParams() {
  return localeParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, `/map`, { title: dict.map.title, description: dict.map.sub });
}

export default async function MapPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ show?: string }>;
}) {
  const { locale, dict } = await resolveLocale(params);

  const sp = await searchParams;
  const initialShow = allShows.some((show) => show.slug === sp.show) ? sp.show! : "";

  const spots: MapSpot[] = allSpots.flatMap((raw) => {
    const g = geoOf(raw.slug);
    if (!g) return [];
    const spot = lSpot(raw, locale);
    return [
      {
        slug: spot.slug,
        name: spot.name,
        area: spot.area,
        lat: g.lat,
        lng: g.lng,
        approx: g.approx,
        shows: showsAtSpot(spot.slug).map(({ show }) => show.slug),
      },
    ];
  });

  const showOptions = allShows.map((s) => ({
    slug: s.slug,
    title: lShow(s, locale).title,
  }));

  return (
    <div className="editorial-index-page">
      <JsonLd data={webPageLd(locale, "Map of K-Drama Filming Locations in Korea", "/map")} />
      <header className="editorial-index-hero">
        <p className="editorial-index-kicker">FIELD MAP · VERIFIED CONNECTIONS</p>
        <SectionHeading title={dict.map.title} as="h1" />
        <p>{dict.map.sub}</p>
      </header>
      <div className="editorial-index-body">
        <MapExplorer key={initialShow} initialShow={initialShow} locale={locale} spots={spots} shows={showOptions} allLabel={dict.map.allSpots} filterLabel={dict.map.filterByShow} />
      </div>
    </div>
  );
}
