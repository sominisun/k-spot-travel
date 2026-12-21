import { allShows, allSpots } from '@/lib/data';
import { lShow, lSpot, regionLabel } from '@/lib/localize';
import { KOREA_LENS_PROFILES } from '@/data/korea-lens-profiles';
import type { Locale } from '@/i18n/config';
import type { Show } from '@/lib/types';

export const discoveryRegions = [...new Set(allSpots.map((spot) => spot.region))].sort();
export function showRegions(show: Show) {
  const places = show.filmingSpots.flatMap(({ spotSlug }) => {
    const spot = allSpots.find((item) => item.slug === spotSlug);
    return spot ? [spot.region] : [];
  });
  return [...new Set([...places, ...(KOREA_LENS_PROFILES.find((p) => p.slug === show.slug)?.regions ?? [])])];
}
export function queryValue(value: string | string[] | undefined) {
  return typeof value === 'string' ? value.trim().slice(0, 120) : '';
}
function matches(text: string, query: string) {
  const haystack = text.normalize('NFKC').toLocaleLowerCase();
  return query.normalize('NFKC').toLocaleLowerCase().split(/\s+/).filter(Boolean).every((word) => haystack.includes(word));
}
export function showSearchText(show: Show, locale: Locale) {
  const profile = KOREA_LENS_PROFILES.find((item) => item.slug === show.slug);
  return `${show.title} ${show.koreanTitle} ${lShow(show, locale).title} ${show.whyVisit} ${lShow(show, locale).whyVisit} ${profile?.themes.join(' ') ?? ''} ${profile?.moods.join(' ') ?? ''} ${profile?.note.en ?? ''} ${profile?.note.ko ?? ''} ${showRegions(show).map((r) => `${r} ${regionLabel(r, locale)} ${regionLabel(r, 'ko')}`).join(' ')}`;
}
export function findShows(locale: Locale, filters: { q: string; region: string; ott: string; status: string }) {
  return allShows.filter((show) => {
    const regions = showRegions(show);
    return (!filters.region || regions.some((region) => region === filters.region)) && (!filters.ott || show.ott.some((o) => o === filters.ott)) && (!filters.status || show.status === filters.status)
      && matches(showSearchText(show, locale), filters.q);
  });
}
export function findPlaces(locale: Locale, filters: { q: string; region: string; type: string }) {
  return allSpots.filter((spot) => (!filters.region || spot.region === filters.region) && (!filters.type || spot.type === filters.type)
    && matches(`${spot.name} ${spot.koreanName} ${spot.area} ${lSpot(spot, locale).name} ${lSpot(spot, locale).area} ${spot.region} ${regionLabel(spot.region, locale)} ${regionLabel(spot.region, 'ko')}`, filters.q));
}
