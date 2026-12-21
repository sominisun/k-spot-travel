import { JourneyNextSteps } from "@/components/JourneyNextSteps";
import { placesForRestaurant, routesWithRestaurant } from "@/lib/journey-navigation";
import { taiwanCopy } from "@/i18n/traditional";
import { restaurantReview, restaurantLabel } from "@/data/restaurant-review";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { l, PUBLISHED_LOCALES } from "@/i18n/config";
import { resolveLocale } from "@/lib/page-utils";
import { allRestaurants, getRestaurant, getSpot, imageOf } from "@/lib/data";
import { SourcedImage } from "@/components/SourcedImage";
import { breadcrumbLd, firstFit } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { lRestaurant, lShowsAtSpot, lSpot, regionLabel } from "@/lib/localize";
import { googleMapsUrl, naverMapUrl } from "@/lib/site";
import { FactRow, Icon, Pill, Rule } from "@/components/ui";
import { WishHeart } from "@/components/WishHeart";
import { JsonLd } from "@/components/JsonLd";
import { EditorialDetailHeader, EditorialDetailShell, EditorialPolaroid } from "@/components/EditorialDetail";

export function generateStaticParams() {
  return PUBLISHED_LOCALES.flatMap((locale) =>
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
  return pageMetadata(locale, `/food/${slug}`, { title: locale === "en" ? firstFit(restaurantReview(slug, "en").mode === "onsite" ? `${r.name}: Walk-In Visit and Location` : `${r.name}: Booking, Prices and Location`, r.name) : `${r.name} — ${dict.food.booking}`, description: r.description });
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
  const pairedPlaces = review.mode === "hold" ? [] : placesForRestaurant(slug).map((placeSlug) => ({
    spot: lSpot(getSpot(placeSlug)!, locale),
    show: lShowsAtSpot(placeSlug, locale)[0]?.show,
  }));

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
            {r.name}{" "}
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

      {imageOf(`food-${r.slug}`) ? (
        <EditorialPolaroid className="mt-6">
          <SourcedImage slug={`food-${r.slug}`} alt={r.name} ratio="aspect-[16/9]" sizes="(min-width: 768px) 720px, 100vw" priority />
        </EditorialPolaroid>
      ) : null}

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

      {pairedPlaces.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-display text-lg font-bold">{{ en: "Places to pair with this meal", ko: "이 식사와 함께 갈 만한 곳", ja: "この食事と組み合わせたい場所", zh: "可与这一餐搭配的地点", "zh-hant": taiwanCopy("可与这一餐搭配的地点"), es: "Lugares para combinar con esta comida" }[locale]}</h2>
          <p className="mt-2 text-sm text-ink-soft">{{ en: "These places share a day with this restaurant in our free itineraries. Check the transfer and your table time before fixing the order.", ko: "무료 코스에서 이 식당과 같은 날에 묶인 장소입니다. 순서를 정하기 전에 이동 경로와 식사 시간을 확인하세요.", ja: "無料コースでこの店と同じ日に組んでいる場所です。順番を決める前に、移動経路と食事の時間をご確認ください。", zh: "这些地点在免费行程中与本餐厅安排在同一天。确定顺序前，请先确认交通路线和用餐时间。", "zh-hant": taiwanCopy("这些地点在免费行程中与本餐厅安排在同一天。确定顺序前，请先确认交通路线和用餐时间。"), es: "Estos lugares comparten día con el restaurante en nuestros itinerarios gratuitos. Revisa el traslado y la hora de tu mesa antes de fijar el orden." }[locale]}</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {pairedPlaces.map(({ spot, show }) => (
              <Link key={spot.slug} href={l(locale, `/spots/${spot.slug}`)} className="rounded-[8px] border border-line p-4 hover:border-indigo">
                <p className="text-xs text-ink-faint">{show ? `${show.title} · ` : ""}{spot.area}</p>
                <p className="mt-0.5 font-display font-bold">{spot.name} →</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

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
          url: `${SITE.url}/${locale}/food/${r.slug}`,
          ...(imageOf(`food-${r.slug}`) ? { image: `${SITE.url}${imageOf(`food-${r.slug}`)!.url}` } : {}),
          servesCuisine: r.cuisine,
          address: r.address,
          description: r.description,
        }}
      />
      <JsonLd data={breadcrumbLd(locale, [[dict.nav.food, "/food"], [r.name, `/food/${r.slug}`]])} />
    </EditorialDetailShell>
  );
}
