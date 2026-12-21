export function lensVisitHref(slug: string, choice: string, pin?: string) {
  const params = new URLSearchParams({ lens: choice });
  if (pin) params.set("pin", pin);
  return `/shows/${encodeURIComponent(slug)}?${params}#trip-cut`;
}

export function savedTitleSelection(items: { showSlugs?: string[] }[], eligible: string[]) {
  const allowed = new Set(eligible);
  return [...new Set(items.flatMap((item) => item.showSlugs ?? []))].filter((slug) => allowed.has(slug));
}

export function matchingVisitHref(slug: string, visits: { id: string; regions: string[] }[], region: string) {
  const visit = visits.find((item) => item.regions.includes(region)) ?? visits[0];
  return visit ? lensVisitHref(slug, visit.id) : `/shows/${encodeURIComponent(slug)}`;
}

export function lensRestaurantSlug(placeSlug: string): string | undefined {
  return placeSlug === 'trid-cheongdam' ? 'trid-seoul' : undefined;
}
