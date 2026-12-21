import { SCREEN_VISITS, screenCopy, screenConfig, screenOptions, checkedAt } from './screen-visits';
import type { Locale } from '@/i18n/config';
import { getBasicTravel, type BasicVisitSlug } from './basic-visit-travel';
import { getKoreaLens } from './korea-lens';
import { lensVisitHref } from '@/lib/lens-links';
import copy from './l10n/visit-comparison.json';

export const VISIT_COMPARISON = [
  { slug: 'vincenzo', choice: 'plaza-and-market', alternative: 'plaza-only', budget: [13100, 23100], from: true },
  { slug: 'winter-sonata', choice: 'island-unhurried', alternative: 'island-short', budget: [55400, 75400], from: false },
  { slug: 'moving', choice: 'market-return', alternative: 'stream-return', budget: [13100, 23100], from: true },
  { slug: 'pachinko', choice: 'studio-unhurried', alternative: 'studio-focused', budget: [105400, 135400], from: false },
] satisfies { slug: BasicVisitSlug; choice: string; alternative: string; budget: [number, number]; from: boolean }[];

export function comparisonVisits(locale: Locale, matchingSlugs: string[]) {
  const newVisits = SCREEN_VISITS.filter(slug => matchingSlugs.includes(slug)).map(slug => {
    const t = screenCopy(slug, locale);
    const [choice, alternative] = screenConfig[slug].choices;
    return { slug, choice, time: t.time, basis: t.station, weather: t.rain, alternative: t.short,
      notice: slug === "bts-arirang" ? t.cost : t.budget, budget: [screenOptions(slug).budget ?? (slug === 'bts-arirang' ? 13100 : 70000)], from: slug !== 'perfect-crown',
      travel: getBasicTravel(slug, locale, choice)!,
      href: lensVisitHref(slug, choice), alternativeHref: lensVisitHref(slug, alternative), checkedAt };
  });
  return [...newVisits, ...VISIT_COMPARISON.filter(item => matchingSlugs.includes(item.slug)).map(item => ({
    ...item,
    ...copy[locale].visits[item.slug],
    travel: getBasicTravel(item.slug, locale, item.choice)!,
    href: lensVisitHref(item.slug, item.choice),
    alternativeHref: lensVisitHref(item.slug, item.alternative),
    checkedAt: getKoreaLens(item.slug)!.lastEditorialReview,
  }))];
}
export const COMPARISON_COPY = copy;
