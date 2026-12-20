import type { Locale } from "@/i18n/config";
import { applyPlaceDecisionReview, placeDecisionReview } from "@/data/place-decision-review";
import type { Spot, Show } from "./types";
import { KOREA_LENSES } from "@/data/korea-lens";
import { localizeKoreaLens } from "./localize-korea-lens";

export function spotDecisionFacts(spot: Spot, locale: Locale): Spot {
  if (placeDecisionReview(spot.slug)) return applyPlaceDecisionReview(spot, locale);
  const matches = KOREA_LENSES.flatMap(lens => lens.experiences.filter(item => item.placeSlug === spot.slug).map(experience => ({ lens, experience })));
  const match = matches.find(item => item.experience.connectionType === "exact") ?? matches[0];
  if (!match) return spot;
  const lens = localizeKoreaLens(match.lens, locale);
  const experience = lens.experiences.find(item => item.id === match.experience.id)!;
  const place = lens.places.find(item => item.slug === spot.slug)!;
  const facts = place.operationalFacts;
  const values = (kinds: string[]) => facts.filter(item => kinds.includes(item.kind)).map(item => `${item.label}: ${item.value} (${item.checkedAt})`).join(" · ");
  const sources = lens.evidence.filter(item => place.officialSourceIds.includes(item.id) || experience.evidenceIds.includes(item.id));
  return { ...spot,
    description: `${experience.screenContext} ${experience.travelerDecision}`,
    hours: values(["hours", "closure"]) || spot.hours,
    admission: values(["admission"]) || spot.admission,
    tips: experience.visitDecisions,
    sources: [...new Map([...(spot.sources ?? []), ...sources.map(item => ({ title: item.title, url: item.url, publisher: item.publisher }))].map(item => [item.url, item])).values()],
  };
}

export function showConnectionFacts(show: Show, locale: Locale): Show {
  const source = KOREA_LENSES.find(lens => lens.slug === show.slug);
  if (!source) return show;
  const lens = localizeKoreaLens(source, locale);
  return { ...show, filmingSpots: show.filmingSpots.map(spot => {
    const review = placeDecisionReview(spot.spotSlug);
    const experience = lens.experiences.find(item => item.placeSlug === spot.spotSlug);
    return { ...spot, sceneNote: review?.copy[locale].claim ?? (experience ? `${experience.whyHere} ${experience.screenContext}` : spot.sceneNote) };
  }) };
}
