import type { KoreaLensRecord, LensChoice } from "@/data/korea-lens";

export function lensRouteStops(lens: KoreaLensRecord, choice: LensChoice) {
  const seen = new Set<string>();
  return choice.experienceIds.flatMap((id) => {
    const experience = lens.experiences.find((item) => item.id === id);
    const place = lens.places.find((item) => item.slug === experience?.placeSlug);
    if (!experience || !place || seen.has(place.slug) || place.visitability === "not-visitable" ||
        !Number.isFinite(place.lat) || !Number.isFinite(place.lng) ||
        Math.abs(place.lat!) > 90 || Math.abs(place.lng!) > 180) return [];
    seen.add(place.slug);
    return [{ experience, place, lat: place.lat!, lng: place.lng! }];
  });
}

const OLD_SEOUL_PLACES = new Set(["gwangjang-market", "bukchon-hanok-village", "sewoon-cheonggye", "deoksugung-stonewall-path"]);

export function oldSeoulChoiceMatch(lens: KoreaLensRecord, choice: LensChoice) {
  const selected = choice.experienceIds.map((id) => lens.experiences.find((item) => item.id === id));
  if (selected.some((experience) => !experience || (!experience.isOptional &&
      lens.places.find((place) => place.slug === experience.placeSlug)?.region !== "seoul"))) return undefined;
  const primary = lensRouteStops(lens, choice).filter((stop) => !stop.experience.isOptional);
  return primary.length > 0 && primary.every((stop) => stop.place.region === "seoul")
    ? primary.find((stop) => OLD_SEOUL_PLACES.has(stop.place.slug))?.place
    : undefined;
}
