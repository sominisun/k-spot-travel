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

const { allRestaurants, allRoutes } = load('../src/lib/data.ts');
const { lRestaurant, lRoute } = load('../src/lib/localize.ts');
const { restaurantReview, restaurantLabel } = load('../src/data/restaurant-review.ts');
const { googleMapsUrl, naverMapUrl } = load('../src/lib/site.ts');
const locales = ['en','ko','ja','zh','zh-hant','es'];
assert.equal(allRestaurants.length,11);
assert(!allRestaurants.some(r=>r.slug==='eulji-myeonok'));
let links=0;
for (const r of allRestaurants) {
  const baseline=restaurantReview(r.slug,'en');
  for (const locale of locales) {
    const value=lRestaurant(r,locale),review=restaurantReview(r.slug,locale);
    assert.equal(value.mapQuery,baseline.mapQuery);
    assert.equal(value.address,baseline.address);
    assert.equal(value.bookingUrl,baseline.bookingUrl);
    assert.equal(value.description,review.description);
    assert.equal(value.bookingMethod,review.bookingMethod);
    assert.deepEqual(value.tips,[review.price,review.alternative]);
    for(const field of ['price','alternative','bookingMethod','description']) assert(review[field].length>30);
    // Prices and phone numbers must not change during translation.
    for(const field of ['price','bookingMethod']) {
      const nums=text=>(text.match(/[0-9]+(?:[,.][0-9]+)*/g)||[]).map(x=>x.replace(/[,.]/g,'')).filter(x=>Number(x)>=1000).sort();
      assert.deepEqual(nums(review[field]),nums(baseline[field]),`${r.slug}/${locale}/${field} numeric drift`);
    }
    if(locale!=='en') assert.notEqual(review.price,baseline.price);
    assert(restaurantLabel(review.mode,locale));
    for(const source of review.sources) assert.equal(new URL(source.url).protocol,'https:');
    if(review.mode==='global') assert.equal(new URL(review.bookingUrl).hostname,'www.catchtable.net');
    if(['hold','onsite'].includes(review.mode)) assert.equal(value.bookingUrl,undefined);
    for(const url of [googleMapsUrl(value.mapQuery),naverMapUrl(value.mapQuery)]) assert(decodeURIComponent(url).includes(value.mapQuery.replaceAll(' ','+')) || decodeURIComponent(url).includes(value.mapQuery));
  }
}
assert.match(restaurantReview('fabri-kitchen','en').address,/Gangnam/);
assert.match(restaurantReview('tian-mi-mi','en').name,/Hongdae/);
assert.match(restaurantReview('deepin','en').name,/Sindang/);
assert.match(restaurantReview('toledo-pasta-bar','en').name,/Vesuvio/);
assert.match(restaurantReview('toledo-pasta-bar','en').address,/Dasan-ro 24-gil/);
for(const route of allRoutes) for(const locale of locales) {
 const value=lRoute(route,locale);
 for(const day of value.dayPlans) for(const stop of day.stops) {
  assert(!['Toledo Pasta Bar','Fabri Kitchen'].includes(stop.candidate));
  if(!stop.restaurantSlug) continue;
  const r=restaurantReview(stop.restaurantSlug,locale);
  assert.notEqual(r.mode,'hold');
  assert(stop.note.includes(r.bookingMethod) && stop.note.includes(r.price));
  assert.equal(stop.title,r.name);
  if(stop.restaurantSlug==='haenyeo-kitchen') assert.equal(stop.time,'12:00');
  links++;
 }
}
console.log(`PASS: 11 restaurants × 6 languages; ${links} linked route meals; branch-specific maps, prices, booking status and fallback copy.`);
if (process.argv.includes('--http')) {
 const escapeHtml = text => text.replaceAll('&','&amp;').replaceAll("'",'&#x27;').replaceAll('\"','&quot;');
 const origin=process.env.QA_ORIGIN || 'http://localhost:3013';
 let pages=0;
 for(const locale of locales) {
  await Promise.all(allRestaurants.map(async r=>{
   const response=await fetch(`${origin}/${locale}/food/${r.slug}`);
   assert.equal(response.status,200);
   const html=await response.text();
   const review=restaurantReview(r.slug,locale);
   assert(html.includes(escapeHtml(restaurantLabel('price',locale))));
   assert(html.includes(escapeHtml(restaurantLabel('alternative',locale))));
   assert(html.includes('restaurant-sources'));
   assert(html.includes(review.address));
   if(review.bookingUrl) assert(html.includes(`href="${review.bookingUrl}"`));
   if(review.mode==='hold') assert(!html.includes('href="https://map.naver.com'));
   else assert(html.includes(naverMapUrl(review.mapQuery).replaceAll('&','&amp;')));
   pages++;
  }));
  await Promise.all(allRoutes.map(async route=>{
   const response=await fetch(`${origin}/${locale}/routes/${route.slug}`);
   assert.equal(response.status,200);
   const html=await response.text();
   for(const stop of route.dayPlans.flatMap(d=>d.stops)) if(stop.restaurantSlug) assert(html.includes(`href="/${locale}/food/${stop.restaurantSlug}"`));
   pages++;
  }));
 }
 console.log(`PASS HTTP: ${pages} rendered restaurant/route pages, booking/map anchors and 6-language sections.`);
}
