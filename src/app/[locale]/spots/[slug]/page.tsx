import { screenVisitForPlace, screenShow } from "@/data/screen-visits";
import { JourneyNextSteps } from "@/components/JourneyNextSteps";
import { diningForSpot } from "@/lib/journey-navigation";
import { restaurantLabel, restaurantReview } from "@/data/restaurant-review";
import { taiwanCopy } from "@/i18n/traditional";
import { placeDecisionReview, placeDirectionsAvailable } from "@/data/place-decision-review";
import { localizeKoreaLens } from "@/lib/localize-korea-lens";
import { SpotDecisionContext } from "@/components/SpotDecisionContext";
import { pageMetadata } from "@/lib/page-metadata";
import { getKoreaLens } from "@/data/korea-lens";
import { lensVisitHref } from "@/lib/lens-links";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { l, PUBLISHED_LOCALES } from "@/i18n/config";
import { resolveLocale } from "@/lib/page-utils";
import {
  allSpots,
  geoOf,
  imageOf,
  getSpot,
  routesWithSpot,
} from "@/lib/data";
import {
  lRestaurant,
  lRoute,
  lShowsAtSpot,
  lSpotsOfShow,
  lSpot,
  regionLabel,
  typeLabel,
} from "@/lib/localize";
import { googleMapsUrl, naverMapUrl, SITE } from "@/lib/site";
import { sceneGuide } from "@/data/scene-guides";
import { spotDeepDive } from "@/data/spot-deep-dives";
import { SourcedImage } from "@/components/SourcedImage";
import { breadcrumbLd, firstFit, fitDescription } from "@/lib/seo";
import { LeafletMap } from "@/components/LeafletMap";
import { StampButton } from "@/components/StampButton";
import { WishHeart } from "@/components/WishHeart";
import { FactRow, Icon, Pill, Rule } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import {
  EditorialDetailHeader,
  EditorialDetailShell,
  EditorialPolaroid,
} from "@/components/EditorialDetail";

export function generateStaticParams() {
  return PUBLISHED_LOCALES.flatMap((locale) =>
    allSpots.map((s) => ({ locale, slug: s.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  const { slug } = await params;
  const source = getSpot(slug);
  if (!source) return {};
  const spot = lSpot(source, locale);
  const deepDive = spotDeepDive(slug, locale);
  const filmedFor = locale === "en"
    ? lShowsAtSpot(spot.slug, locale).find(({ show }) => {
        const experience = getKoreaLens(show.slug)?.experiences.find((item) => item.placeSlug === spot.slug);
        return experience?.connectionType === "exact" && !experience.contextLabel.startsWith("Sources disagree");
      })?.show
    : undefined;
  const connection = filmedFor?.category === "animation" ? "Real-Life Location" : "Filming Location";
  const enTitle = firstFit(
    ...(filmedFor ? [`${spot.name}: ${filmedFor.title} ${connection} — How to Visit`, `${spot.name}: ${filmedFor.title} ${connection}`, `${spot.name}: ${connection} and How to Visit`] : []),
    `${spot.name}: How to Visit and Its Screen Connection`,
    `${spot.name}: How to Visit`,
    spot.name,
  );
  const baseDescription = fitDescription(spot.description.replace(/^Official tourism sources identify this venue or neighborhood\. Individual doors and camera positions are not surveyed\.\s*/, ""));
  const access = spot.howToGet?.match(/^.*?[.!?](?=\s|$)/)?.[0];
  const enDescription = baseDescription.length < 120
    ? [...(access ? [`${baseDescription} Getting there: ${access}`] : []), `${baseDescription} Location: ${spot.area}.`].find((text) => text.length <= 155) ?? baseDescription
    : baseDescription;
  return pageMetadata(locale, `/spots/${slug}`, { title: deepDive?.metaTitle ?? (locale === "en" ? enTitle : `${spot.name} — ${dict.nav.spots}`), description: deepDive?.metaDescription ?? (locale === "en" ? enDescription : baseDescription) });
}

export default async function SpotPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, dict } = await resolveLocale(params);
  const { slug } = await params;
  const source = getSpot(slug);
  if (!source) notFound();
  const spot = lSpot(source, locale);

  const review = placeDecisionReview(spot.slug);
  const deepDive = spotDeepDive(spot.slug, locale);
  const sources = [...new Map([...(spot.sources ?? []), ...(deepDive?.sources ?? [])].map((item) => [item.url, item])).values()];
  const directionsAvailable = placeDirectionsAvailable(spot.slug);
  const overseas = ["first-cliff-walk-grindelwald", "iseltwald-pier"].includes(spot.slug);
  const shows = lShowsAtSpot(spot.slug, locale);
  const pairedVisit = screenVisitForPlace(spot.slug);
  if (pairedVisit && !shows.some(({ show }) => show.slug === pairedVisit)) {
    shows.push({ show: screenShow(pairedVisit, locale), sceneNote: spot.description });
  }
  const restricted = review?.status === "reservation-required" || review?.status === "permission-required";
  const seenAlternatives = new Set([spot.slug]);
  const alternatives = shows.flatMap(({ show }) =>
    lSpotsOfShow(show, locale).flatMap(({ spot: other, sceneNote }) => {
      const status = placeDecisionReview(other.slug)?.status;
      if (seenAlternatives.has(other.slug) || !placeDirectionsAvailable(other.slug) || status === "reservation-required" || status === "overseas") return [];
      seenAlternatives.add(other.slug);
      return [{ show, spot: other, note: placeDecisionReview(other.slug) ? other.description : sceneNote || other.description }];
    }),
  ).slice(0, 4);
  const routes = routesWithSpot(spot.slug).map((r) => lRoute(r, locale));
  const nearby = diningForSpot(spot.slug, spot.region)
    .map((r) => lRestaurant(r, locale));
  const g = geoOf(spot.slug);
  const photo = imageOf(spot.slug);
  const hasPhoto = Boolean(photo);
  const firstSentence = (text?: string) => text?.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;
  const screenLinks = shows.map(({ show }) => {
    const lensSource = getKoreaLens(show.slug);
    const experience = lensSource?.experiences.find((item) => item.placeSlug === spot.slug);
    if (!experience) return show.title;
    const status = experience.contextLabel.startsWith("Sources disagree")
      ? "sources disagree on this location"
      : experience.connectionType === "exact"
        ? "filming location named by the linked sources"
        : experience.connectionType === "cultural-context"
          ? "cultural context, not a confirmed filming location"
          : "our route pairing, not a confirmed filming location";
    return `${show.title}: ${status}`;
  });
  const quickAnswer = ([
    ["Where", spot.area],
    ["Getting there", firstSentence(spot.howToGet)],
    ["Cost", firstSentence(spot.admission)],
    ["Screen connection", screenLinks.join("; ")],
    ["Sources checked", spot.checkedAt],
  ] as [string, string | undefined][]).filter((row): row is [string, string] => Boolean(row[1]));
  const morePhotosLabel = { en: "More views of this place", ko: "이 장소의 다른 모습", ja: "この場所の別の写真", zh: "查看此地更多照片", "zh-hant": taiwanCopy("查看此地更多照片"), es: "Más vistas de este lugar" };

  return (
    <EditorialDetailShell category="spot">
      <nav className="text-xs font-semibold text-ink-faint">
        <Link href={l(locale, "/spots")} className="hover:text-indigo">
          {dict.nav.spots}
        </Link>{" "}
        / {spot.name}
      </nav>

      <EditorialDetailHeader className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Pill tone="indigo">{regionLabel(spot.region, locale)}</Pill>
            <Pill>{typeLabel(spot.type, locale)}</Pill>
          </div>
          <h1 className="mt-2 font-display text-3xl leading-tight font-bold sm:text-4xl">
            {spot.name}{" "}
            {spot.koreanName && spot.koreanName !== spot.name ? (
              <span className="ml-2 text-xl font-semibold text-ink-faint">
                {spot.koreanName}
              </span>
            ) : null}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <WishHeart id={`spot:${spot.slug}`} size={18} />
          <StampButton
            spotSlug={spot.slug}
            labelIdle={dict.stamps.checkIn}
            labelDone={dict.stamps.checkedIn}
          />
        </div>
      </EditorialDetailHeader>

      {hasPhoto ? (
        <EditorialPolaroid className="mt-6">
          <SourcedImage slug={spot.slug} alt={spot.name} ratio="aspect-[2/1]" priority />
        </EditorialPolaroid>
      ) : (
        <div className="editorial-no-photo mt-6">
          <span>{{ en: "PLACE GUIDE · ONLINE SOURCES", ko: "장소 가이드 · 온라인 출처", ja: "場所ガイド・オンライン資料", zh: "地点指南 · 在线来源", "zh-hant": taiwanCopy("地点指南 · 在线来源"), es: "GUÍA DEL LUGAR · FUENTES EN LÍNEA" }[locale]}</span>
          <strong>{spot.name}</strong>
          <p>{dict.common.noPhotoYet}</p>
        </div>
      )}

      {review && "photoNote" in review && hasPhoto ? <p className="mt-2 text-xs leading-relaxed text-ink-faint">{review.photoNote[locale]}</p> : null}

      {photo?.gallery?.length ? (
        <details className="mt-4 rounded-[8px] border border-line p-4">
          <summary className="cursor-pointer text-sm font-semibold text-indigo">{morePhotosLabel[locale]}</summary>
          <div className={`mt-4 grid gap-4 ${photo.gallery.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {photo.gallery.map((imageSlug) => (
              <EditorialPolaroid key={imageSlug}>
                <SourcedImage slug={imageSlug} alt={spot.name} ratio="aspect-[3/2]" />
              </EditorialPolaroid>
            ))}
          </div>
        </details>
      ) : null}

      {locale === "en" ? (
        <section className="mt-6 rounded-[8px] border border-line bg-band px-4 py-3" aria-labelledby="quick-answer">
          <h2 id="quick-answer" className="text-[11px] font-bold tracking-[0.18em] text-ink-faint uppercase">Quick answer</h2>
          <dl className="mt-2 divide-y divide-line text-sm">
            {quickAnswer.map(([label, value]) => (
              <div key={label} className="grid gap-x-4 gap-y-0.5 py-2 sm:grid-cols-[9rem_1fr]">
                <dt className="font-bold text-ink">{label}</dt>
                <dd className="leading-relaxed text-ink-soft">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <p className="mt-6 text-lg leading-relaxed text-ink-soft">{spot.description}</p>

      {deepDive?.sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2 className="font-display text-xl font-bold">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed text-ink-soft">{paragraph}</p>
          ))}
          {section.list ? (
            <ul className="mt-3 space-y-2">
              {section.list.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed text-ink-soft">
                  <Icon name="check" size={15} className="mt-0.5 shrink-0 text-celadon" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      {/* Appears in */}
      {shows.length > 0 ? <section className="mt-8">
        <h2 className="font-display text-xl font-bold">{{ en: "The screen connection and your visit", ko: "작품 연결과 방문 판단", ja: "作品とのつながりと訪問の判断", zh: "作品关联与游览选择", "zh-hant": taiwanCopy("作品关联与游览选择"), es: "La conexión con la obra y tu visita" }[locale]}</h2>
        <div className="mt-3 space-y-3">
          {shows.map(({ show, sceneNote }) => {
            const guide = review ? undefined : sceneGuide(show.slug, spot.slug);
            const lensSource = getKoreaLens(show.slug);
            const lens = lensSource ? localizeKoreaLens(lensSource, locale) : undefined;
            const experience = review ? undefined : lens?.experiences.find(item => item.placeSlug === spot.slug);
            const choice = lens?.choices.find((option) => option.experienceIds.some((id) => lens.experiences.find((exp) => exp.id === id)?.placeSlug === spot.slug));
            return (
              <div key={show.slug} className="rounded-[8px] border border-line p-4">
                <Link
                  href={l(locale, choice ? lensVisitHref(show.slug, choice.id, spot.slug) : `/shows/${show.slug}`)}
                  className="font-display font-bold hover:text-indigo"
                >
                  {show.title} →
                </Link>
                {!experience && guide?.episode ? (
                  <span className="ml-2 rounded-[4px] border border-celadon px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-celadon uppercase">
                    {guide.episode}
                  </span>
                ) : null}
                {experience && lens ? <SpotDecisionContext lens={lens} placeSlug={spot.slug} locale={locale} /> : sceneNote && sceneNote !== spot.description ? <p className="mt-1 text-sm text-ink-soft italic">“{sceneNote}”</p> : null}
                {!experience && guide?.shotTip ? (
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    <span className="font-bold text-indigo">{dict.common.shotTip}: </span>
                    {guide.shotTip}
                  </p>
                ) : null}
                {!experience && guide?.nowNote ? (
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    <span className="font-bold text-celadon">{dict.common.nowNote}: </span>
                    {guide.nowNote}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section> : null}

      {alternatives.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-display text-xl font-bold">{(restricted
            ? { en: "If you cannot get in: places from the same title you can visit", ko: "들어가지 못할 때: 같은 작품에서 방문할 수 있는 곳", ja: "入れないときは：同じ作品で訪問できる場所", zh: "无法进入时：同一作品中可以游览的地点", "zh-hant": taiwanCopy("无法进入时：同一作品中可以游览的地点"), es: "Si no puedes entrar: lugares de la misma obra que sí puedes visitar" }
            : { en: "Where to go next from the same title", ko: "같은 작품에서 이어 갈 곳", ja: "同じ作品で次に行く場所", zh: "同一作品的下一站", "zh-hant": taiwanCopy("同一作品的下一站"), es: "Siguiente parada de la misma obra" })[locale]}</h2>
          <p className="mt-2 text-sm text-ink-soft">{{ en: "These places are in different areas. Open each one for access, cost and travel time before you add it to the day.", ko: "서로 다른 지역에 있습니다. 일정에 넣기 전에 각 장소의 방문 조건과 비용, 이동 시간을 확인하세요.", ja: "それぞれ別のエリアにあります。日程に入れる前に、各ページで訪問条件・費用・移動時間をご確認ください。", zh: "这些地点位于不同区域。加入行程前，请先查看各地点的游览条件、费用和交通时间。", "zh-hant": taiwanCopy("这些地点位于不同区域。加入行程前，请先查看各地点的游览条件、费用和交通时间。"), es: "Estos lugares están en zonas distintas. Antes de sumarlos al día, revisa en cada uno el acceso, el coste y el tiempo de traslado." }[locale]}</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {alternatives.map(({ show, spot: other, note }) => (
              <Link key={other.slug} href={l(locale, `/spots/${other.slug}`)} className="rounded-[8px] border border-line p-4 hover:border-indigo">
                <p className="text-xs text-ink-faint">{show.title} · {regionLabel(other.region, locale)}</p>
                <p className="mt-0.5 font-display font-bold">{other.name} →</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{note}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Facts */}
      <section className="mt-8 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="font-display text-xl font-bold">{dict.common.howToGet}</h2>
          <dl className="mt-2">
            <FactRow label={dict.common.address}>{spot.address}</FactRow>
            <FactRow label={dict.common.howToGet}>{spot.howToGet}</FactRow>
            {spot.hours ? <FactRow label={dict.common.hours}>{spot.hours}</FactRow> : null}
            {spot.admission ? (
              <FactRow label={dict.common.admission}>{spot.admission}</FactRow>
            ) : null}
          </dl>
          {directionsAvailable && !restricted && !overseas && source.koreanName && locale !== "ko" ? (
            <div className="mt-4 rounded-[8px] border-2 border-indigo/25 bg-band p-4">
              <p className="text-[10px] font-bold tracking-[0.18em] text-indigo uppercase">
                {dict.common.taxiCard}
              </p>
              <p className="mt-1.5 font-display text-2xl font-bold">{source.koreanName}</p>
              <p className="text-sm text-ink-soft">여기로 가 주세요</p>
              <p className="mt-2 text-[11px] leading-relaxed text-ink-faint">{dict.common.taxiHint}</p>
            </div>
          ) : null}
          {directionsAvailable ? <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={googleMapsUrl(spot.mapQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-line px-3.5 py-2 text-[13px] font-bold text-ink-soft hover:border-indigo hover:text-indigo"
            >
              {dict.common.openInGoogleMaps} <Icon name="external" size={13} />
            </a>
            {!overseas ? <a
              href={naverMapUrl(spot.mapQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-line px-3.5 py-2 text-[13px] font-bold text-ink-soft hover:border-indigo hover:text-indigo"
            >
              {dict.common.openInNaverMap} <Icon name="external" size={13} />
            </a> : null}
          </div> : null}
        </div>
        <div>
          <h2 className="font-display text-xl font-bold">{dict.common.tips}</h2>
          <ul className="mt-2 space-y-2">
            {spot.tips.map((tip) => (
              <li key={tip} className="flex gap-2 text-sm text-ink-soft">
                <Icon name="check" size={15} className="mt-0.5 shrink-0 text-celadon" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {g && directionsAvailable ? (
        <section className="mt-8">
          <LeafletMap
            markers={[
              { lat: g.lat, lng: g.lng, label: spot.name, sub: spot.area, approx: g.approx },
            ]}
            height="h-[300px]"
          />
          {g.approx ? (
            <p className="mt-1.5 text-[11px] text-ink-faint">≈ {dict.common.approxLocation}</p>
          ) : null}
        </section>
      ) : null}

      {nearby.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-display text-xl font-bold">{{ en: "Food elsewhere in this region", ko: "같은 지역의 식사 선택지", ja: "同じ地域の食事の選択肢", zh: "同一区域的餐饮选择", "zh-hant": taiwanCopy("同一区域的餐饮选择"), es: "Comida en la misma región" }[locale]}</h2>
          <p className="mt-2 text-sm text-ink-soft">{{ en: "These are suggestions in the same region, not within walking distance. Check the transfer before adding one.", ko: "도보로 가깝다는 뜻은 아닙니다. 현재 코스에 추가하기 전에 실제 이동 경로를 확인하세요.", ja: "徒歩圏内とは限りません。この訪問に加える前に移動経路を確認してください。", zh: "不代表步行可达。加入此次行程前请确认实际交通路线。", "zh-hant": taiwanCopy("不代表步行可达。加入此次行程前请确认实际交通路线。"), es: "No se garantiza que estén a pie. Comprueba el traslado antes de añadirlos a esta visita." }[locale]}</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {nearby.map((r) => (
              <Link
                key={r.slug}
                href={l(locale, `/food/${r.slug}`)}
                className="rounded-[8px] border border-line p-4 hover:border-indigo"
              >
                <p className="font-display font-bold">{r.name}</p>
                <p className="mt-0.5 text-xs text-ink-faint">
                  {r.cuisine} · {restaurantLabel(restaurantReview(r.slug, locale).mode, locale)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {routes.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-display text-xl font-bold">{dict.common.relatedRoutes}</h2>
          <ul className="mt-3 space-y-2">
            {routes.map((r) => (
              <li key={r.slug}>
                <Link
                  href={l(locale, `/routes/${r.slug}`)}
                  className="text-sm font-bold text-indigo hover:underline"
                >
                  {r.title} ({r.days} {dict.common.days}) →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <JourneyNextSteps locale={locale} guides={["how-to-plan-kdrama-trip", "best-time-to-visit-korea"]} />
      <Rule className="mt-10" />
      {sources.length ? (
        <section className="mt-6">
          <h2 className="font-display text-xl font-bold">{{ en: "Sources checked online", ko: "온라인 확인 출처", ja: "オンライン確認資料", zh: "在线核实来源", "zh-hant": taiwanCopy("在线核实来源"), es: "Fuentes consultadas en línea" }[locale]}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {sources.map(ref => <li key={ref.url}><a href={ref.url} target="_blank" rel="noopener noreferrer" className="text-indigo underline underline-offset-2">{ref.title} · {ref.publisher}</a></li>)}
          </ul>
        </section>
      ) : null}
      <p className="mt-4 text-xs text-ink-faint">
        {dict.common.lastVerified}: {deepDive?.checkedAt ?? spot.checkedAt ?? SITE.lastVerified} ·{" "}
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
          "@type": directionsAvailable ? "TouristAttraction" : "Place",
          name: spot.name,
          url: `${SITE.url}/${locale}/spots/${spot.slug}`,
          description: spot.description,
          address: spot.address,
          ...(photo ? { image: `${SITE.url}${photo.url}` } : {}),
          ...(g && directionsAvailable ? { geo: { "@type": "GeoCoordinates", latitude: g.lat, longitude: g.lng } } : {}),
        }}
      />
      <JsonLd data={breadcrumbLd(locale, [[dict.nav.spots, "/spots"], [spot.name, `/spots/${spot.slug}`]])} />
    </EditorialDetailShell>
  );
}
