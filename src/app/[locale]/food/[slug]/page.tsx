import { JourneyNextSteps } from "@/components/JourneyNextSteps";
import { routesWithRestaurant } from "@/lib/journey-navigation";
import { restaurantReview, restaurantLabel } from "@/data/restaurant-review";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { l, LOCALES } from "@/i18n/config";
import { resolveLocale } from "@/lib/page-utils";
import { allRestaurants, getRestaurant } from "@/lib/data";
import { lRestaurant, regionLabel } from "@/lib/localize";
import { googleMapsUrl, naverMapUrl } from "@/lib/site";
import { FactRow, Icon, Pill, Rule } from "@/components/ui";
import { WishHeart } from "@/components/WishHeart";
import { JsonLd } from "@/components/JsonLd";
import { EditorialDetailHeader, EditorialDetailShell } from "@/components/EditorialDetail";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    allRestaurants.map((r) => ({ locale, slug: r.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  const { slug } = await params;
  const source = getRestaurant(slug);
  if (!source) return {};
  const r = lRestaurant(source, locale);
  return pageMetadata(locale, `/food/${slug}`, { title: `${r.name} — ${dict.food.booking}`, description: r.description });
}

export default async function RestaurantPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, dict } = await resolveLocale(params);
  const { slug } = await params;
  const source = getRestaurant(slug);
  if (!source) notFound();
  const r = lRestaurant(source, locale);
  const review = restaurantReview(slug, locale);

  return (
    <EditorialDetailShell category="food" width="reading">
      <nav className="text-xs font-semibold text-ink-faint">
        <Link href={l(locale, "/food")} className="hover:text-indigo">
          {dict.nav.food}
        </Link>{" "}
        / {r.name}
      </nav>

      <EditorialDetailHeader className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            {r.sourceShow ? <Pill tone="indigo">{r.sourceShow}</Pill> : null}
            <Pill>{r.cuisine}</Pill>
            <Pill>{restaurantLabel(review.mode, locale)}</Pill>
          </div>
          <h1 className="mt-2 font-display text-3xl leading-tight font-bold">
            {r.name}
            {r.koreanName ? (
              <span className="ml-2 text-lg font-semibold text-ink-faint">
                {r.koreanName}
              </span>
            ) : null}
          </h1>
          {r.chef ? (
            <p className="mt-1 text-sm font-semibold text-ink-faint">{r.chef}</p>
          ) : null}
        </div>
        <WishHeart id={`food:${r.slug}`} size={18} />
      </EditorialDetailHeader>

      <p className="mt-5 text-lg leading-relaxed text-ink-soft">{r.description}</p>

      {/* Booking box — the point of this page */}
      <section className="mt-7 rounded-[8px] border-2 border-indigo/20 bg-indigo-soft/40 p-5">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-indigo">
          <Icon name="calendar" size={18} />
          {dict.food.booking}
        </h2>
        <p className="mt-2 leading-relaxed text-ink-soft">{r.bookingMethod}</p>
        {r.bookingUrl ? (
          <a
            href={r.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded-[8px] bg-indigo px-4 py-2 text-sm font-bold text-white hover:bg-indigo-deep"
          >
            {restaurantLabel(review.mode, locale)} <Icon name="external" size={14} />
          </a>
        ) : null}
        {review.mode === "global" ? <p className="mt-3 text-sm leading-relaxed text-ink-soft">{restaurantLabel("globalHelp", locale)}</p> : null}
      </section>

      <section className="mt-7 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="font-display text-lg font-bold">{restaurantLabel("price", locale)}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{review.price}</p>
          <h2 className="mt-5 font-display text-lg font-bold">{restaurantLabel("alternative", locale)}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{review.alternative}</p>
        </div>
        <div>
          <dl>
            <FactRow label={dict.common.address}>{r.address}</FactRow>
            <FactRow label={restaurantLabel("area", locale)}>
              {regionLabel(r.region, locale)} · {r.area}
            </FactRow>
          </dl>
          {review.mode === "hold" ? <p className="mt-3 text-sm font-semibold text-ink-soft">{restaurantLabel("former", locale)}</p> : (
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={googleMapsUrl(r.mapQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-line px-3.5 py-2 text-[13px] font-bold text-ink-soft hover:border-indigo hover:text-indigo"
            >
              {dict.common.openInGoogleMaps} <Icon name="external" size={13} />
            </a>
            <a
              href={naverMapUrl(r.mapQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-line px-3.5 py-2 text-[13px] font-bold text-ink-soft hover:border-indigo hover:text-indigo"
            >
              {dict.common.openInNaverMap} <Icon name="external" size={13} />
            </a>
          </div>
          )}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="restaurant-sources">
        <h2 id="restaurant-sources" className="font-display text-lg font-bold">{restaurantLabel("sources", locale)}</h2>
        <ul className="mt-2 space-y-2 text-sm">
          {review.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-indigo underline underline-offset-2">{source.title} <Icon name="external" size={12} /></a></li>)}
        </ul>
      </section>
      <JourneyNextSteps locale={locale} routes={routesWithRestaurant(slug).map(route => route.slug)} guides={["booking-restaurants-catchtable", "tmoney-and-subway"]} />
      <Rule className="mt-10" />
      <p className="mt-4 text-xs text-ink-faint">
        {restaurantLabel("checked", locale)}: {review.checkedAt} ·{" "}
        <Link
          href={l(locale, "/contact")}
          className="underline underline-offset-2 hover:text-indigo"
        >
          {dict.common.reportInfo}
        </Link>
      </p>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": slug === "gwangjang-bindaetteok-alley" || review.mode === "hold" ? "Place" : "Restaurant",
          name: r.name,
          servesCuisine: r.cuisine,
          address: r.address,
          description: r.description,
        }}
      />
    </EditorialDetailShell>
  );
}
