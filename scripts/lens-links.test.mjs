import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lensVisitHref, matchingVisitHref, savedTitleSelection } from '../src/lib/lens-links.ts';
const catalog = JSON.parse(readFileSync(new URL('../src/data/screen-travel-expansion.json', import.meta.url)));
test('a saved alternative opens that choice explicitly, overriding another session choice', () => {
  const url = new URL(lensVisitHref('kingdom', 'busan-forest', 'ahopsan-forest'), 'https://example.test');
  assert.equal(url.searchParams.get('lens'), 'busan-forest');
  assert.equal(url.searchParams.get('pin'), 'ahopsan-forest');
  assert.equal(url.hash, '#trip-cut');
});
test('a regional result opens a visit in that region, not the first catalog choice', () => {
  assert.equal(matchingVisitHref('kingdom', [{id:'mungyeong-set',regions:['gyeongsang']},{id:'busan-forest',regions:['busan']}], 'busan'), '/shows/kingdom?lens=busan-forest#trip-cut');
});
test('saved places and routes produce eligible, unique title candidates without inventing choices', () => {
  assert.deepEqual(savedTitleSelection([{showSlugs:['kingdom','kingdom']},{showSlugs:['unsupported','hotel-del-luna']},{}], ['kingdom','hotel-del-luna']), ['kingdom','hotel-del-luna']);
});
test('new catalog has unique places and official evidence for every published place link', () => {
  const places = new Set(catalog.spots.map(p => p.slug));
  const sources = new Map(catalog.sources.map(s => [s.id,s]));
  assert.equal(places.size, catalog.spots.length);
  assert.equal(new Set(catalog.works.map(w => w.slug)).size, catalog.works.length);
  for (const work of catalog.works) for (const ref of work.filmingSpots) assert.ok(places.has(ref.spotSlug));
  for (const place of catalog.spots) {
    assert.ok(place.sources.some(id => sources.get(id)?.sourceType === 'filming'));
    for (const id of place.sources) assert.ok(sources.has(id));
    assert.ok(place.lat > 32 && place.lat < 40 && place.lng > 123 && place.lng < 133);
    assert.ok(place.hours && place.howToGet && place.tips.length);
  }
});
