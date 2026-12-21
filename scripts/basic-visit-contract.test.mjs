import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import Module, { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
const load = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const resolve = Module._resolveFilename;
Module._resolveFilename = function (id, parent, ...rest) {
  return resolve.call(this, id.startsWith('@/') ? path.join(root, 'src', id.slice(2)) : id, parent, ...rest);
};
Module._extensions['.ts'] = (module, file) => module._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
}).outputText, file);
const { getKoreaLens } = load('../src/data/korea-lens.ts');
const { localizeBasicLens, getBasicReview } = load('../src/lib/localize-basic-visit.ts');
const { getBasicTravel } = load('../src/data/basic-visit-travel.ts');
const { lensRouteStops, oldSeoulChoiceMatch } = load('../src/lib/lens-route.ts');
const { lSpot } = load('../src/lib/localize.ts');
const { getSpot, imageOf } = load('../src/lib/data.ts');
const { KOREA_LENS_PROFILES } = load('../src/data/korea-lens-profiles.ts');

for (const locale of ['en', 'ko', 'ja', 'zh', 'es']) {
  test(`${locale}: Moving choices keep independent destinations and matching station returns`, () => {
    const lens = localizeBasicLens(getKoreaLens('moving'), locale);
    for (const [i, station] of ['동대문역', '응암역'].entries()) {
      const choice = lens.choices[i];
      const stops = lensRouteStops(lens, choice);
      assert.equal(stops.length, 1);
      assert.equal(stops[0].place.slug, i === 0 ? 'dongdaemun-market' : 'bulgwangcheon-stream');
      const travel = getBasicTravel('moving', locale, choice.id);
      assert(travel.links.every(link => decodeURIComponent(link.href).endsWith(station)));
      assert.equal(oldSeoulChoiceMatch(lens, choice), undefined);
      assert(lens.tripCuts[choice.id].every(stop => stop.title && stop.note));
      assert(imageOf(stops[0].place.slug)?.url);
      const spot = lSpot(getSpot(stops[0].place.slug), locale);
      assert.equal(spot.howToGet, travel.outbound);
      assert(lens.experiences[i].visitDecisions.includes(spot.hours));
    }
    assert.equal(lens.experiences[0].connectionType, 'cultural-context');
    if (locale !== 'en') assert.notEqual(lens.choices[0].label, getKoreaLens('moving').choices[0].label);
  });
  test(`${locale}: Pachinko keeps Nonsan, full return budget and unresolved closure visible`, () => {
    const lens = localizeBasicLens(getKoreaLens('pachinko'), locale);
    const review = getBasicReview('pachinko', locale);
    const digits = text => text.replace(/[,.]/g, '');
    assert(digits(review.cost).includes('50400'));
    const budget = digits(getBasicTravel('pachinko', locale).budget);
    assert(budget.includes('105400') && budget.includes('135400'));
    for (const choice of lens.choices) {
      const stops = lensRouteStops(lens, choice);
      assert.deepEqual(stops.map(stop => stop.place.slug), ['sunshine-studio']);
      assert.equal(stops[0].place.region, 'chungcheong');
      assert.equal(oldSeoulChoiceMatch(lens, choice), undefined);
      const travel = getBasicTravel('pachinko', locale, choice.id);
      assert(decodeURIComponent(travel.links[1].href).endsWith('논산역'));
      assert(lens.tripCuts[choice.id].some(stop => stop.note.includes('60')));
    }
    assert(lens.places[0].operationalFacts.some(fact => fact.kind === 'hours' && fact.value.includes('17:30')));
    assert(review.sourceIds.includes('sunshine-operator') && review.sourceIds.includes('sunshine-city'));
    const hours = lens.places[0].operationalFacts.find(fact => fact.kind === 'hours');
    assert.equal(lSpot(getSpot('sunshine-studio'), locale).hours, `${hours.label}: ${hours.value} (${hours.checkedAt})`);
    assert(lens.experiences[0].visitDecisions.includes(hours.value));
  });
}
test('both visits are discoverable in My Korea Lens with correct regions', () => {
  assert.deepEqual(KOREA_LENS_PROFILES.find(p => p.slug === 'moving').regions, ['seoul']);
  assert.deepEqual(KOREA_LENS_PROFILES.find(p => p.slug === 'pachinko').regions, ['chungcheong']);
  assert.equal(40400 + 10000 + 40000 + 15000, 105400);
  assert.equal(40400 + 10000 + 60000 + 25000, 135400);
});

const { comparisonVisits, VISIT_COMPARISON } = load('../src/data/visit-comparison.ts');
const { findShows } = load('../src/lib/discovery.ts');
const { SCREEN_VISITS } = load('../src/data/screen-visits.ts');
for (const locale of ['en', 'ko', 'ja', 'zh', 'zh-hant', 'es']) {
  test(`${locale}: comparison budgets and both choices agree with the full visit`, () => {
    const rows = comparisonVisits(locale, [...SCREEN_VISITS, ...VISIT_COMPARISON.map(item => item.slug)]);
    assert.equal(rows.length, 7);
    for (const row of rows) {
      const lens = getKoreaLens(row.slug);
      const digits = row.travel.budget.replace(/[,.]/g, '');
      row.budget.forEach(value => assert(digits.includes(String(value))));
      for (const href of [row.href, row.alternativeHref]) {
        const url = new URL(href, 'http://localhost');
        assert(lens.choices.some(choice => choice.id === url.searchParams.get('lens')));
        assert.equal(url.hash, '#trip-cut');
      }
      assert(row.time && row.basis && row.weather && row.alternative);
      assert.equal(row.checkedAt, lens.lastEditorialReview);
    }
  });
}
test('comparison follows search filters and disappears for unrelated or empty results', () => {
  const results = region => findShows('en', { q: '', region, ott: '', status: '' }).map(show => show.slug);
  assert.deepEqual(comparisonVisits('en', results('seoul')).map(item => item.slug), ['bts-arirang', 'vincenzo', 'moving']);
  assert.deepEqual(comparisonVisits('en', results('jeolla')).map(item => item.slug), ['perfect-crown']);
  assert.deepEqual(comparisonVisits('en', results('chungcheong')).map(item => item.slug), ['pachinko']);
  assert.deepEqual(comparisonVisits('en', []), []);
  assert.deepEqual(comparisonVisits('en', ['squid-game']), []);
});
