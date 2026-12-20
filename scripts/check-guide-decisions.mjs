// Run with Node; transpile only the local data modules needed for these assertions.
import fs from 'node:fs';
import path from 'node:path';
import Module, { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import ts from 'typescript';
const load = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (id, parent, ...args) {
  return originalResolve.call(this, id.startsWith('@/') ? path.join(root, 'src', id.slice(2)) : id, parent, ...args);
};
load.extensions['.ts'] = function (module, filename) {
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true, resolveJsonModule: true } }).outputText, filename);
};
const { allArticles, allSpots, allShows, allRestaurants, showsAtSpot } = load('../src/lib/data.ts');
const { lArticle, lSpot } = load('../src/lib/localize.ts');
const { localizeKoreaLens } = load('../src/lib/localize-korea-lens.ts');
const { CORE_GUIDE_SLUGS, PRACTICAL_GUIDE_SLUGS, GUIDE_DECISION_SLUGS, getGuideDecision } = load('../src/data/guide-decisions.ts');
const { getKoreaLens } = load('../src/data/korea-lens.ts');
const { getCoursePractical } = load('../src/data/course-practical.ts');
const { isBasicVisit, getBasicTravel } = load('../src/data/basic-visit-travel.ts');
const { SCREEN_VISITS, isScreenVisit, screenConfig } = load('../src/data/screen-visits.ts');
const { lensRouteStops } = load('../src/lib/lens-route.ts');
const locales = ['en', 'ko', 'ja', 'zh', 'zh-hant', 'es'];
const practicalOnly = process.argv.includes('--practical');
const selectedSlugs = practicalOnly ? PRACTICAL_GUIDE_SLUGS : GUIDE_DECISION_SLUGS;
const numbers = value => [...value.matchAll(/\d[\d,]*/g)].map(x => x[0].replaceAll(',', '')).filter(x => Number(x) >= 30).sort();
for (const slug of selectedSlugs) {
  const source = allArticles.find(x => x.slug === slug);
  assert(source, slug);
  for (const locale of locales) {
    const decision = getGuideDecision(slug, locale);
    const article = lArticle(source, locale);
    assert.equal(article.title, decision.copy.title);
    assert.equal(article.excerpt, decision.copy.intro);
    assert.equal(article.sections.length, 7);
    assert.equal(article.faq, undefined, `${slug}: stale FAQ must not survive`);
    for (const [index, field] of ['fit', 'skip', 'return', 'budget', 'weather', 'detail'].entries()) {
      assert.equal(article.sections[index].paragraphs.join('\n\n'), decision.copy[field]);
      assert.deepEqual(numbers(decision.copy[field]), numbers(getGuideDecision(slug, 'en').copy[field]), `${locale}/${slug}/${field}: numbers diverge`);
      if (locale !== 'en') assert.notEqual(decision.copy[field], getGuideDecision(slug, 'en').copy[field], `${locale}/${slug}/${field}: untranslated`);
    }
    if (PRACTICAL_GUIDE_SLUGS.includes(slug)) {
      assert.equal(decision.checkedAt, '2026-10-02');
      assert.equal(Object.keys(decision.copy.headings).length, 6);
      const numeric = v => [...v.replace(/October|octubre/g, '10').matchAll(/\d[\d,]*/g)].map(x => x[0].replaceAll(',', '')).filter(x => Number(x) > 1).sort();
      for (const field of ['budget', 'detail', 'return', 'skip']) assert.deepEqual(numeric(decision.copy[field]), numeric(getGuideDecision(slug, 'en').copy[field]), `${locale}/${slug}/${field}: numeric conditions diverge`);
      if (slug === 'jjimjilbang-first-timer') assert(article.related.some(x => x.href === '/guide/busan-set-jetting'));
      if (slug === 'kdrama-food-bucket-list') assert(article.related.some(x => x.href === '/food/myeongdong-kyoja'));
    }
    assert(decision.sources.length > 0);
    for (const item of decision.sources) assert(new URL(item.url).protocol === 'https:');
    for (const item of article.related) {
      const parts = item.href.split('/');
      const collection = { guide: allArticles, spots: allSpots, shows: allShows, food: allRestaurants }[parts[1]];
      if (collection) assert(collection.some(x => x.slug === parts[2]), `${slug}: broken ${item.href}`);
      else assert(['planner', 'saved'].includes(parts[1]), item.href);
    }
  }
}
const dmz = JSON.stringify(lArticle(allArticles.find(x => x.slug === 'dmz-tour-guide'), 'en'));
assert(dmz.includes('Monday'));
assert(!dmz.includes('Tuesday'));
assert(!dmz.includes('photography is allowed'));
let spots = 0, contexts = 0;
for (const spot of practicalOnly ? [] : allSpots) {
  let matches = 0;
  for (const { show } of showsAtSpot(spot.slug)) {
    const source = getKoreaLens(show.slug);
    if (!source?.experiences.some(x => x.placeSlug === spot.slug)) continue;
    matches++;
    contexts++;
    for (const locale of locales) {
      const lens = localizeKoreaLens(source, locale);
      const experience = lens.experiences.find(x => x.placeSlug === spot.slug);
      assert(experience.whyHere && experience.travelerDecision);
      assert(experience.evidenceIds.length > 0);
      assert(experience.evidenceIds.every(id => lens.evidence.some(x => x.id === id)));
      const choice = lens.choices.find(x => x.experienceIds.includes(experience.id));
      assert(choice, `${locale}/${spot.slug}: no matching choice`);
      if (isBasicVisit(lens.slug) || isScreenVisit(lens.slug)) {
        const travel = getBasicTravel(lens.slug, locale, choice.id);
        assert(travel.return && travel.budget);
      } else {
        const info = getCoursePractical(lens, choice, locale);
        assert(info && info.returnHub && info.copy.weatherCopy[info.weather], `${locale}/${spot.slug}: missing practical context`);
      }
    }
  }
  if (matches) spots++;
}
for (const locale of locales) {
  for (const slug of SCREEN_VISITS) {
    const lens = localizeKoreaLens(getKoreaLens(slug), locale);
    const config = screenConfig[slug];
    assert.deepEqual(lens.choices.map(c => c.id), config.choices);
    for (const [i, choice] of lens.choices.entries()) {
      const stops = lensRouteStops(lens, choice).filter(stop => !stop.experience.isOptional);
      assert.deepEqual(stops.map(stop => stop.place.slug), config.places.slice(0, config.stopsByChoice?.[i] ?? 2 - i));
      assert.equal(lens.tripCuts[choice.id].at(-1).note, getBasicTravel(slug, locale, choice.id).return);
      for (const { place } of stops) {
        assert.equal(place.name, lSpot(allSpots.find(s => s.slug === place.slug), locale).name);
      }
    }
    const related = localizeKoreaLens(getKoreaLens(config.related), locale);
    assert(related.presentation.nextLinks.some(link => link.href === '/shows/' + slug));
  }
  const handam = lSpot(allSpots.find(x => x.slug === 'handam-coastal-trail'), locale);
  const lens = localizeKoreaLens(getKoreaLens('when-life-gives-you-tangerines'), locale);
  assert(handam.description.includes(lens.experiences.find(x => x.placeSlug === handam.slug).screenContext));
  const market = lSpot(allSpots.find(x => x.slug === 'goseong-five-day-market'), locale);
  assert(market.hours.includes('14:00'), 'Reviewed market closing time must replace legacy 17:00');
  assert(!market.hours.includes('17:00'));
}
console.log(JSON.stringify({ guides: selectedSlugs.length, localizedGuides: selectedSlugs.length * locales.length, spots, contexts, localizedSpotPages: spots * locales.length, result: 'PASS' }));

// Check actual server-rendered copy: a data-only pass must not hide stale public pages.
if (process.argv.includes('--http')) {
  const base = process.env.GUIDE_QA_BASE || 'http://localhost:3013';
  let pages = 0;
  const linked = new Set();
  for (const slug of practicalOnly ? PRACTICAL_GUIDE_SLUGS : CORE_GUIDE_SLUGS) for (const locale of locales) {
    const decision = getGuideDecision(slug, locale);
    assert.equal(decision.checkedAt, '2026-10-02');
    const article = lArticle(allArticles.find(x => x.slug === slug), locale);
    const url = `${base}/${locale}/guide/${slug}`;
    const response = await fetch(url);
    assert.equal(response.status, 200, url);
    const html = await response.text();
    const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>');
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, url);
    for (const field of ['fit', 'skip', 'budget', 'detail', 'return', 'weather']) for (const paragraph of decision.copy[field].split('\n\n')) assert(visible.includes(paragraph), `${url}: missing ${field}`);
    if (decision.copy.headings) for (const heading of Object.values(decision.copy.headings)) assert(visible.includes(heading), `${url}: missing topic heading`);
    assert(visible.includes(decision.checkedAt), `${url}: missing review date`);
    for (const source of decision.sources) assert(html.includes(source.url.replaceAll('&', '&amp;')), `${url}: missing source`);
    for (const link of article.related) linked.add(`${base}/${locale}${link.href}`);
    pages++;
  }
  for (const url of linked) assert.equal((await fetch(url)).status, 200, url);
  console.log(JSON.stringify({ guideHttpPages: pages, relatedHttpPages: linked.size, result: 'PASS' }));
}
