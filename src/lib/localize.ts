import { isScreenVisit, screenConfig, screenShow, screenSpot, screenVisitForPlace } from "@/data/screen-visits";
import { restaurantReview, restaurantLabel } from "@/data/restaurant-review";
import { reviewRoute } from "./route-review";
import { taiwanCopy } from "@/i18n/traditional";
import { spotDecisionFacts, showConnectionFacts } from "./spot-decision-facts";
import { placeDecisionReview } from "@/data/place-decision-review";
import { applyGuideDecision } from "@/data/guide-decisions";
import { placeDisplayName } from "@/data/place-names";
import { localizeBasicShow, localizeBasicSpot } from "./localize-basic-visit";
// Merges locale content-overlays onto English source data. Every field falls
// back to English, so a missing translation degrades gracefully, never breaks.
import type { Locale } from "@/i18n/config";
import type { Article, BeautyGuide, Restaurant, Show, Spot, TravelRoute } from "./types";
import { EMPTY_OVERLAY, type ContentOverlay } from "@/data/l10n/types";
import { ARTICLE_CATEGORY_L10N, REGION_L10N, SPOT_TYPE_L10N } from "@/data/l10n/labels";
import { ko } from "@/data/l10n/ko";
import { ja } from "@/data/l10n/ja";
import { zh } from "@/data/l10n/zh";
import { es } from "@/data/l10n/es";
import { REGION_LABELS, spotsOfShow, showsAtSpot, getSpot } from "./data";
import { reviewedShow, reviewedSpot } from "@/data/basic-guide-reviewed";
import reviewedCorrectionsJson from "@/data/l10n/reviewed-corrections.json";

type ReviewedCorrection = {
  spots: Record<string, Partial<Pick<Spot, "description" | "howToGet" | "hours" | "admission" | "tips" | "area">>>;
  shows: Record<string, { synopsis: string; whyVisit: string; scenes: Record<string, string> }>;
};
const REVIEWED_CORRECTIONS = reviewedCorrectionsJson as Record<Exclude<Locale, "en">, ReviewedCorrection>;

const OVERLAYS: Record<Locale, ContentOverlay> = {
  en: EMPTY_OVERLAY,
  ko,
  ja,
  zh, "zh-hant": taiwanCopy(zh),
  es,
};

export function regionLabel(region: string, locale: Locale): string {
  return REGION_L10N[locale]?.[region] ?? REGION_LABELS[region] ?? region;
}

export function typeLabel(type: string, locale: Locale): string {
  return SPOT_TYPE_L10N[locale]?.[type] ?? SPOT_TYPE_L10N.en[type] ?? type;
}

export function categoryLabel(category: string, locale: Locale): string {
  return ARTICLE_CATEGORY_L10N[locale]?.[category] ?? category;
}

export function hasArticleL10n(slug: string, locale: Locale): boolean {
  return Boolean(OVERLAYS[locale].articles[slug]);
}

export function lArticle(article: Article, locale: Locale): Article {
  const o = OVERLAYS[locale].articles[article.slug];
  if (!o) return applyGuideDecision(article, locale);
  return applyGuideDecision({
    ...article,
    title: o.title ?? article.title,
    excerpt: o.excerpt ?? article.excerpt,
    sections: article.sections.map((s, i) => ({
      heading: o.sections?.[i]?.heading ?? s.heading,
      paragraphs: o.sections?.[i]?.paragraphs ?? s.paragraphs,
      list: o.sections?.[i]?.list ?? s.list,
      tip: o.sections?.[i]?.tip ?? s.tip,
    })),
    faq: o.faq ?? article.faq,
    related: article.related?.map((r, i) => ({
      ...r,
      label: o.relatedLabels?.[i] ?? r.label,
    })),
  }, locale);
}

export function lShow(show: Show, locale: Locale): Show {
  if (isScreenVisit(show.slug)) return screenShow(show.slug, locale);
  const reviewed = reviewedShow(show);
  const o = OVERLAYS[locale].shows[show.slug];
  const basic = localizeBasicShow({
    ...reviewed,
    title: o?.title ?? (locale === "ko" ? reviewed.koreanTitle : reviewed.title),
    koreanTitle: locale === "ko" ? reviewed.title : reviewed.koreanTitle,
    synopsis: o?.synopsis ?? reviewed.synopsis,
    whyVisit: o?.whyVisit ?? reviewed.whyVisit,
    genres: o?.genres ?? reviewed.genres,
    filmingSpots: reviewed.filmingSpots.map((f) => ({
      ...f,
      sceneNote: placeDecisionReview(f.spotSlug)?.copy[locale].claim ?? o?.scenes?.[f.spotSlug] ?? f.sceneNote,
    })),
  }, locale);
  const localized = { ...basic, filmingSpots: basic.filmingSpots.map(spot => ({ ...spot, sceneNote: placeDecisionReview(spot.spotSlug)?.copy[locale].claim ?? spot.sceneNote })) };
  if (locale === "en") return showConnectionFacts(localized, locale);
  const correction = REVIEWED_CORRECTIONS[locale].shows[show.slug];
  if (!correction) return showConnectionFacts(localized, locale);
  return showConnectionFacts({
    ...localized,
    synopsis: correction.synopsis,
    whyVisit: correction.whyVisit,
    filmingSpots: localized.filmingSpots.map((spot) => ({
      ...spot,
      sceneNote: placeDecisionReview(spot.spotSlug)?.copy[locale].claim ?? correction.scenes[spot.spotSlug] ?? spot.sceneNote,
    })),
  }, locale);
}

export function lSpot(spot: Spot, locale: Locale): Spot {
  const visit = screenVisitForPlace(spot.slug);
  if (visit) return screenSpot(visit, screenConfig[visit].places.findIndex(id => id === spot.slug), locale);
  const reviewed = reviewedSpot(spot);
  const o = OVERLAYS[locale].spots[spot.slug];
  const koName = locale === "ko" ? reviewed.koreanName : undefined;
  const localized = localizeBasicSpot({
    ...reviewed,
    name: placeDisplayName(spot.slug, locale, o?.name ?? koName ?? reviewed.name),
    description: o?.description ?? reviewed.description,
    howToGet: o?.howToGet ?? reviewed.howToGet,
    hours: o?.hours ?? reviewed.hours,
    admission: o?.admission ?? reviewed.admission,
    tips: o?.tips ?? reviewed.tips,
    area: o?.area ?? reviewed.area,
  }, locale);
  if (locale === "en") return spotDecisionFacts(localized, locale);
  const correction = REVIEWED_CORRECTIONS[locale].spots[spot.slug];
  return spotDecisionFacts(correction ? { ...localized, ...correction } : localized, locale);
}

export function lRoute(route: TravelRoute, locale: Locale): TravelRoute {
  const o = OVERLAYS[locale].routes[route.slug];
  const localized = {
    ...route,
    title: o?.title ?? route.title,
    bestFor: o?.bestFor ?? route.bestFor,
    dayPlans: route.dayPlans.map((day, di) => ({
      ...day, theme: o?.themes?.[di] ?? day.theme,
    })),
  };
  return reviewRoute(localized, locale, slug => {
    const spot = getSpot(slug);
    return spot ? lSpot(spot, locale) : undefined;
  });
}

export function lRestaurant(r: Restaurant, locale: Locale): Restaurant {
  const o = OVERLAYS[locale].restaurants[r.slug];
  const review = restaurantReview(r.slug, locale);
  return {
    ...r,
    name: review.name, koreanName: review.koreanName,
    address: review.address, area: review.area, mapQuery: review.mapQuery,
    bookingUrl: review.bookingUrl,
    description: review.description, bookingMethod: review.bookingMethod,
    signature: [], tips: [review.price, review.alternative],
    cuisine: r.slug === "deepin" ? restaurantLabel("deepinCuisine", locale) : r.slug === "fabri-kitchen" ? restaurantLabel("italian", locale) : o?.cuisine ?? r.cuisine,
  };
}

export function lBeauty(b: BeautyGuide, locale: Locale): BeautyGuide {
  const o = OVERLAYS[locale].beauty[b.slug];
  if (!o) return b;
  return {
    ...b,
    title: o.title ?? b.title,
    description: o.description ?? b.description,
    whereToBuy: o.whereToBuy ?? b.whereToBuy,
    oliveYoungTip: o.oliveYoungTip ?? b.oliveYoungTip,
    tips: o.tips ?? b.tips,
    picks: b.picks.map((p, i) => ({ ...p, why: o.whys?.[i] ?? p.why })),
  };
}

// Localized composite helpers -------------------------------------------------

export function lSpotsOfShow(show: Show, locale: Locale) {
  const localized = lShow(show, locale);
  return spotsOfShow(show).map(({ spot, sceneNote }) => ({
    spot: lSpot(spot, locale),
    sceneNote:
      localized.filmingSpots.find((f) => f.spotSlug === spot.slug)?.sceneNote ??
      sceneNote,
  }));
}

export function lShowsAtSpot(spotSlug: string, locale: Locale) {
  return showsAtSpot(spotSlug).map(({ show }) => {
    const ls = lShow(show, locale);
    return {
      show: ls,
      sceneNote:
        ls.filmingSpots.find((f) => f.spotSlug === spotSlug)?.sceneNote ?? "",
    };
  });
}
