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
const { allRoutes, allRestaurants, allShows, allSpots, allArticles, routesForShow } = load('../src/lib/data.ts');
const { lRoute, lArticle } = load('../src/lib/localize.ts');
const { routesWithRestaurant, diningForSpot, routeNavigationStops } = load('../src/lib/journey-navigation.ts');
const { restaurantReview } = load('../src/data/restaurant-review.ts');
const { routeLegUrl } = load('../src/lib/route-review.ts');
const { CORE_GUIDE_SLUGS } = load('../src/data/guide-decisions.ts');
const { lensRestaurantSlug } = load('../src/lib/lens-links.ts');
const locales = ['en', 'ko', 'ja', 'zh', 'zh-hant', 'es'];
const { getKoreaLens } = load('../src/data/korea-lens.ts');
const { localizeKoreaLens } = load('../src/lib/localize-korea-lens.ts');
const { getCoursePractical } = load('../src/data/course-practical.ts');
for (const locale of locales) {
  const lens=localizeKoreaLens(getKoreaLens('culinary-class-wars'),locale);
  const choice=lens.choices.find(c=>c.id==='chef-table-seoul');
  const practical=getCoursePractical(lens,choice,locale);
  assert.equal(practical.start.query,restaurantReview('trid-seoul',locale).mapQuery);
  assert.equal(practical.finish.query,restaurantReview('trid-seoul',locale).mapQuery);
}

assert.equal(lensRestaurantSlug('trid-cheongdam'), 'trid-seoul');
assert.equal(lensRestaurantSlug('current-area-plan-b'), undefined);
assert.equal(diningForSpot('bukchon-hanok-village', 'seoul')[0].slug, 'tosokchon-samgyetang');
assert(!diningForSpot('bukchon-hanok-village', 'seoul').some(r => r.slug === 'trid-seoul'));
for (const spot of allSpots) for (const r of diningForSpot(spot.slug,spot.region)) {
  assert.equal(r.region,spot.region);
  assert.notEqual(restaurantReview(r.slug,'en').mode,'hold');
}
let segments=0, meals=0;
for (const locale of locales) for (const raw of allRoutes) {
  const route=lRoute(raw,locale);
  for (const day of route.dayPlans) {
    const stops=routeNavigationStops(day,locale);
    for (const stop of day.stops.filter(s=>s.restaurantSlug)) {
      const r=restaurantReview(stop.restaurantSlug,locale);
      assert.notEqual(r.mode,'hold', `${raw.slug}: held meal`);
      assert(stop.note.includes(r.price) && stop.note.includes(r.bookingMethod));
      assert(stops.some(s=>s.href===`/food/${stop.restaurantSlug}` && s.query===r.mapQuery));
      assert(routesWithRestaurant(stop.restaurantSlug).some(r=>r.slug===raw.slug));
      meals++;
    }
    for(let i=1;i<stops.length;i++) {
      const params=new URL(routeLegUrl(stops[i-1].query,stops[i].query)).searchParams;
      assert.equal(params.get('origin'),stops[i-1].query);
      assert.equal(params.get('destination'),stops[i].query);segments++;
    }
  }
}
console.log(JSON.stringify({meals,segments,data:'PASS'}));
if(process.argv.includes('--http')) {
  const base=process.env.JOURNEY_QA_BASE || 'http://localhost:3013';
  const failures=[],targets=new Set();let pages=0;
  const escape=s=>s.replaceAll('&','&amp;');
  const groups={shows:allShows,spots:allSpots,routes:allRoutes,food:allRestaurants,guide:allArticles.filter(a=>CORE_GUIDE_SLUGS.includes(a.slug))};
  const known=new Set(Object.entries({...groups,guide:allArticles}).flatMap(([kind,items])=>items.map(x=>`/${kind}/${x.slug}`)));
  const check=(test,message)=>{if(!test)failures.push(message);};
  for(const locale of locales) for(const [kind,items] of Object.entries(groups)) for(const item of items) {
    const pathname=`/${locale}/${kind}/${item.slug}`;
    const response=await fetch(base+pathname);const html=await response.text();pages++;
    check(response.status===200,`${pathname}: HTTP ${response.status}`);
    check((html.match(/<h1(?:\s|>)/g)||[]).length===1,`${pathname}: h1`);
    const has=href=>html.includes(`href="${escape(`/${locale}${href}`)}"`);
    if(kind!=='guide') check(html.includes('data-journey-next'),`${pathname}: missing next actions`);
    if(kind==='shows') {
      for(const r of routesForShow(item.slug)) check(has(`/routes/${r.slug}`),`${pathname}: missing route ${r.slug}`);
      check(has('/guide/how-to-plan-kdrama-trip'),`${pathname}: missing preparation`);
    }
    if(kind==='spots') {
      check(!has('/food/toledo-pasta-bar'),`${pathname}: suspended dining suggestion`);
      for(const r of diningForSpot(item.slug,item.region)) check(has(`/food/${r.slug}`),`${pathname}: missing dining ${r.slug}`);
    }
    if(kind==='food') {
      check(has('/guide/booking-restaurants-catchtable'),`${pathname}: missing booking help`);
      for(const r of routesWithRestaurant(item.slug)) check(has(`/routes/${r.slug}`),`${pathname}: missing return route`);
      const price=restaurantReview(item.slug,locale).price;
      check(html.includes(escape(price).replaceAll("'",'&#x27;').replaceAll('"','&quot;')),`${pathname}: reviewed price missing`);
    }
    if(kind==='routes') for(const day of lRoute(item,locale).dayPlans) {
      const stops=routeNavigationStops(day,locale);
      for(let i=1;i<stops.length;i++) check(html.includes(escape(routeLegUrl(stops[i-1].query,stops[i].query))),`${pathname}: omitted segment ${stops[i-1].slug} -> ${stops[i].slug}`);
    }
    if(kind==='guide') for(const link of lArticle(item,locale).related)check(has(link.href),`${pathname}: missing related ${link.href}`);
    for(const match of html.matchAll(/href="([^"#]+)"/g)) {
      const href=match[1].replaceAll('&amp;','&');
      if(!href.startsWith(`/${locale}/`))continue;
      const path=new URL(href,base).pathname;
      if(/^\/[^/]+\/(shows|spots|routes|food|guide)\/[^/]+$/.test(path)) {
        check(known.has(path.slice(locale.length+1)),`${pathname}: nonexistent target ${path}`);
        targets.add(path);
      }
    }
  }
  fs.mkdirSync('tmp/integrated-review-20261002',{recursive:true});
  const report={pages,linkedContentTargets:targets.size,failures};
  fs.writeFileSync('tmp/integrated-review-20261002/http.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify({...report,failures:failures.slice(0,12)}));
  assert.equal(failures.length,0,`${failures.length} integration failures; see report`);
}
