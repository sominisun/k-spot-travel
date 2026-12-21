import { JourneyNextSteps } from "@/components/JourneyNextSteps";
import { PUBLISHER_LD, breadcrumbLd } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";
import { localizeKoreaLens } from "@/lib/localize-korea-lens";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { l } from "@/i18n/config";
import { resolveLocale } from "@/lib/page-utils";
import { PUBLISHED_LOCALES } from "@/i18n/config";
import {
  allShows,
  geoOf,
  getShow,
  imageOf,
  imageSlugForShow,
  OTT_LABELS,
  restaurantsInRegion,
  routesForShow,
} from "@/lib/data";
import { lRestaurant, lRoute, lShow, lSpotsOfShow } from "@/lib/localize";
import { EDITOR, PARTNERS, SITE } from "@/lib/site";
import { SourcedImage } from "@/components/SourcedImage";
import { LeafletMap, type MapMarker } from "@/components/LeafletMap";
import { RestaurantCard, RouteCard, ShowCard } from "@/components/cards";
import { Icon, Pill, Rule } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";
import { ADSENSE } from "@/lib/site";
import { KoreaLensPilot } from "@/components/KoreaLensPilot";
import {
  EditorialDetailHeader,
  EditorialDetailShell,
  EditorialPolaroid,
} from "@/components/EditorialDetail";
import { getKoreaLens } from "@/data/korea-lens";
import { VisitDecisionBrief } from "@/components/VisitDecisionBrief";

export function generateStaticParams() {
  return PUBLISHED_LOCALES.flatMap((locale) =>
    allShows.map((s) => ({ locale, slug: s.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  const { slug } = await params;
  const source = getShow(slug);
  if (!source) return {};
  const baseLens = getKoreaLens(slug);
  const koreaLens = baseLens ? localizeKoreaLens(baseLens, locale) : undefined;
  if (koreaLens) {
    const show = lShow(source, locale);
    return pageMetadata(locale, `/shows/${slug}`, {
      title: locale === "en"
        ? /Locations| Guide|Route/.test(koreaLens.seo.title) && koreaLens.seo.title.length <= 60
          ? koreaLens.seo.title
          : source.category === "animation"
            ? `${show.title}: Real-Life Locations in Korea`
          : koreaLens.experiences.some((item) => item.connectionType === "exact")
            ? `${show.title} Filming Locations in Korea`
            : `${show.title}: Places to Visit in Korea`
        : koreaLens.experiences.some((item) => item.connectionType === "exact")
          ? `${show.title} — ${dict.shows.filmingSpots} · Korea Lens`
          : `${show.title} — Korea Lens`,
      description: koreaLens.seo.description,
      keywords: koreaLens.seo.keywords,
      alternates: {
        canonical: `/${locale}/shows/${koreaLens.slug}`,
      },
      robots: koreaLens.status === "draft" ? { index: false, follow: true } : undefined,
    });
  }
  const show = lShow(source, locale);
  return pageMetadata(locale, `/shows/${slug}`, {
    title: locale === "en" ? (source.category === "animation" ? `${show.title}: Real-Life Locations in Korea` : `${show.title} Filming Locations in Korea`) : `${show.title} — ${dict.shows.filmingSpots}`,
    description: show.whyVisit,
  });
}

export default async function ShowPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, dict } = await resolveLocale(params);
  const { slug } = await params;
  const source = getShow(slug);
  if (!source) notFound();

  const baseLens = getKoreaLens(slug);
  const koreaLens = baseLens ? localizeKoreaLens(baseLens, locale) : undefined;
  const show = lShow(source, locale);
  if (koreaLens) {
    return (
      <>
        <KoreaLensPilot
          locale={locale}
          lens={koreaLens}
          displayTitle={show.title}
          alternateTitle={show.koreanTitle}
        />
        <div className="mx-auto max-w-6xl px-5 pb-8">
          <JourneyNextSteps locale={locale} routes={routesForShow(slug).map(route => route.slug)} guides={["how-to-plan-kdrama-trip", "best-time-to-visit-korea"]} />
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: show.title,
            description: koreaLens.seo.description,
            dateModified: koreaLens.lastEditorialReview,
            mainEntityOfPage: `${SITE.url}/${locale}/shows/${slug}`,
            ...(imageOf(imageSlugForShow(source)) ? { image: `${SITE.url}${imageOf(imageSlugForShow(source))!.url}` } : {}),
            author: { "@type": "Person", name: EDITOR.name, url: `${SITE.url}/en/about` },
            publisher: PUBLISHER_LD,
            about: {
              "@type": "TVSeries",
              name: show.title,
              alternateName: show.koreanTitle,
            },
          }}
        />
        <JsonLd data={breadcrumbLd(locale, [[dict.nav.shows, "/shows"], [show.title, `/shows/${slug}`]])} />
      </>
    );
  }

  const spots = lSpotsOfShow(source, locale);
  const routes = routesForShow(source.slug).map((r) => lRoute(r, locale));
  const regions = [...new Set(spots.map(({ spot }) => spot.region))];
  const food = regions
    .flatMap((r) => restaurantsInRegion(r))
    .slice(0, 3)
    .map((r) => lRestaurant(r, locale));

  // "Fans of this also watched" — shared filming spots first, then shows
  // set in the same regions (keeps readers inside the catalog).
  const spotSet = new Set(source.filmingSpots.map((f) => f.spotSlug));
  const regionSet = new Set(regions);
  const related = allShows
    .filter((s) => s.slug !== source.slug)
    .map((s) => {
      const shared = s.filmingSpots.filter((f) => spotSet.has(f.spotSlug)).length;
      const sameRegion = lSpotsOfShow(s, locale).filter(({ spot }) => regionSet.has(spot.region)).length;
      return { s, score: shared * 10 + sameRegion };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => lShow(x.s, locale));

  const markers: MapMarker[] = spots.flatMap(({ spot }) => {
    const g = geoOf(spot.slug);
    return g
      ? [{ lat: g.lat, lng: g.lng, label: spot.name, sub: spot.area, href: l(locale, `/spots/${spot.slug}`), approx: g.approx }]
      : [];
  });
  return (
    <EditorialDetailShell
      category="show"
      width="wide"
    >
      <nav className="text-xs font-semibold text-ink-faint">
        <Link href={l(locale, "/shows")} className="hover:text-indigo">
          {dict.nav.shows}
        </Link>{" "}
        / {show.title}
      </nav>

      <EditorialDetailHeader>
        <div className="flex flex-wrap items-center gap-1.5">
          {show.status === "trending" ? (
            <Pill tone="red">{dict.common.trending}</Pill>
          ) : (
            <Pill tone="celadon">{dict.common.evergreen}</Pill>
          )}
          {show.ott.map((o) => (
            <Pill key={o}>{show.ottLabel ?? OTT_LABELS[o]}</Pill>
          ))}
          {show.genres.map((g) => (
            <Pill key={g}>{g}</Pill>
          ))}
          <Pill>{show.years}</Pill>
        </div>
        <h1 className="mt-3 font-display text-3xl leading-tight font-bold sm:text-4xl">
          {show.title}{" "}
          <span className="text-xl font-semibold text-ink-faint">{show.koreanTitle}</span>
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{show.synopsis}</p>
      </EditorialDetailHeader>

      <VisitDecisionBrief slug={slug} locale={locale} />

      <EditorialPolaroid className="mt-7">
        <SourcedImage
          slug={imageSlugForShow(show)}
          alt={`${show.title} filming location`}
          ratio="aspect-[2/1]"
          priority
          fallbackTitle={show.title}
        />
      </EditorialPolaroid>

      <section className="mt-8 rounded-[4px] border-l-2 border-indigo bg-indigo-soft/40 px-5 py-4">
        <p className="text-[11px] font-bold tracking-[0.18em] text-indigo uppercase">
          {dict.shows.whyVisit}
        </p>
        <p className="mt-1.5 leading-relaxed text-ink-soft">{show.whyVisit}</p>
      </section>

      <div>

      {/* Filming spots */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">{dict.shows.filmingSpots}</h2>
        <div className="mt-5 space-y-6">
          {spots.map(({ spot, sceneNote }, i) => (
            <div
              key={spot.slug}
              className="grid gap-5 border-b border-line pb-6 last:border-0 sm:grid-cols-[2fr_3fr]"
            >
              <SourcedImage
                slug={spot.slug}
                alt={spot.name}
                ratio="aspect-[4/3]"
                sizes="(min-width:640px) 33vw, 100vw"
                fallbackTitle={spot.name}
                fallbackNote={dict.common.noPhotoYet}
              />
              <div>
                <p className="text-xs font-bold text-ink-faint">
                  {String(i + 1).padStart(2, "0")} · {spot.area}
                </p>
                <Link
                  href={l(locale, `/spots/${spot.slug}`)}
                  className="mt-0.5 block font-display text-xl font-bold hover:text-indigo"
                >
                  {spot.name} →
                </Link>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft italic">
                  “{sceneNote}”
                </p>
                <p className="mt-2 flex items-start gap-1.5 text-sm text-ink-soft">
                  <Icon name="train" size={15} className="mt-0.5 shrink-0 text-ink-faint" />
                  {spot.howToGet}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {markers.length > 0 ? (
        <section className="mt-8">
          <LeafletMap markers={markers} height="h-[340px]" />
        </section>
      ) : null}

      <AdSlot slot={ADSENSE.slotList} className="mt-8" />

      {/* Tour CTA */}
      <section className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[8px] border border-line bg-band p-5">
        <p className="text-sm font-semibold text-ink-soft">{dict.shows.tourCta}</p>
        <a
          href={PARTNERS.klookSearch(`${show.title} tour`)}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="inline-flex items-center gap-1.5 rounded-[8px] bg-indigo px-4 py-2 text-sm font-bold text-white hover:bg-indigo-deep"
        >
          Klook <Icon name="external" size={14} />
        </a>
      </section>

      {routes.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold">{dict.common.relatedRoutes}</h2>
          <div className="mt-5 grid gap-x-6 gap-y-8 sm:grid-cols-2">
            {routes.slice(0, 2).map((r) => (
              <RouteCard key={r.slug} route={r} locale={locale} dict={dict} />
            ))}
          </div>
        </section>
      ) : null}

      {food.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold">{dict.shows.relatedFood}</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {food.map((r) => (
              <RestaurantCard key={r.slug} r={r} locale={locale} dict={dict} />
            ))}
          </div>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold">{dict.shows.alsoWatched}</h2>
          <div className="mt-5 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <ShowCard key={s.slug} show={s} locale={locale} dict={dict} />
            ))}
          </div>
        </section>
      ) : null}

      <Rule className="mt-10" />
      <p className="mt-4 text-xs text-ink-faint">
        {dict.common.lastVerified}: {SITE.lastVerified} ·{" "}
        <Link href={l(locale, "/contact")} className="underline underline-offset-2 hover:text-indigo">
          {dict.common.reportInfo}
        </Link>
      </p>
      </div>

      <JourneyNextSteps locale={locale} guides={["how-to-plan-kdrama-trip", "best-time-to-visit-korea"]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: show.title,
          alternateName: show.koreanTitle,
          description: show.synopsis,
          about: "Filming locations travel guide",
        }}
      />
      <JsonLd data={breadcrumbLd(locale, [[dict.nav.shows, "/shows"], [show.title, `/shows/${slug}`]])} />
    </EditorialDetailShell>
  );
}
