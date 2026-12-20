import reviews from "./l10n/place-decision-review.json";
import type { Locale } from "@/i18n/config";
import type { Spot } from "@/lib/types";

export function placeDecisionReview(slug: string) {
  return reviews[slug as keyof typeof reviews];
}

export function applyPlaceDecisionReview(spot: Spot, locale: Locale): Spot {
  const review = placeDecisionReview(spot.slug);
  if (!review) return spot;
  const copy = review.copy[locale];
  return {
    ...spot,
    description: copy.claim,
    howToGet: copy.travel,
    hours: undefined,
    admission: copy.budget,
    tips: [copy.visit, copy.weather],
    checkedAt: review.checkedAt,
    sources: review.sources,
  };
}

export function placeDirectionsAvailable(slug: string) {
  return placeDecisionReview(slug)?.status !== "permission-required" && slug !== "gwangnyeong-ri-village";
}
