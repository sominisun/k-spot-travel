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
const { allRoutes, getSpot, geoOf, showsAtSpot } = load('../src/lib/data.ts');
const { lRoute, lSpot, lShow } = load('../src/lib/localize.ts');
const { placeDirectionsAvailable } = load('../src/data/place-decision-review.ts');
const { routeLegUrl, routeCopy } = load('../src/lib/route-review.ts');
const locales = ['en','ko','ja','zh','zh-hant','es'];
assert.equal(allRoutes.length, 8);
assert.deepEqual(geoOf('mangjangpo-port'),{lat:33.2590625,lng:126.6396875,approx:true});
let variants=0, legs=0;
const report=[];
for (const route of allRoutes) {
  for (const locale of locales) {
    const value=lRoute(route,locale);
    assert.equal(value.days,value.dayPlans.length);
    assert(value.tagline && value.tips.length);
    for (const day of value.dayPlans) {
      let lastTime='';const points=[];
      for (const stop of day.stops) {
        assert(stop.time>=lastTime, `${route.slug} day${day.day} time order`);lastTime=stop.time;
        assert(stop.note.trim(), `${route.slug} ${locale} empty note`);
        if (!stop.spotSlug) { assert(stop.title); assert(stop.noteKey); continue; }
        assert.notEqual(stop.spotSlug,'gwangnyeong-ri-village');
        assert.notEqual(stop.spotSlug,'hwaseomun-pedestrian-bridge');
        assert(placeDirectionsAvailable(stop.spotSlug));
        const spot=lSpot(getSpot(stop.spotSlug),locale);
        assert.equal(stop.note,spot.description,'route must reuse reviewed localized place facts');
        assert(spot.sources?.length,`${stop.spotSlug} missing evidence`);
        assert(spot.mapQuery,`${stop.spotSlug} missing map search`);
        const point=geoOf(stop.spotSlug);
        assert(point && Number.isFinite(point.lat) && Number.isFinite(point.lng));
        points.push(spot.mapQuery);
        if(stop.spotSlug==='bukchon-hanok-village') assert(stop.time>='10:00' && stop.time<'17:00');
        if(stop.spotSlug==='seongsan-ilchulbong') assert(stop.time>='09:00');
        if(locale==='zh-hant') assert(!/[韩广场尔]/.test(spot.name),spot.name);
      }
      for(let i=1;i<points.length;i++) {
        const url=new URL(routeLegUrl(points[i-1],points[i]));
        assert.equal(url.pathname,'/maps/dir/');
        assert.equal(url.searchParams.get('api'),'1');
        assert.equal(url.searchParams.get('origin'),points[i-1]);
        assert.equal(url.searchParams.get('destination'),points[i]);
        assert(!url.searchParams.has('query')); assert.equal(url.searchParams.get('travelmode'),'transit'); legs++;
      }
    }
    variants++;
  }
}
for(const slug of new Set(allRoutes.flatMap(r=>r.dayPlans.flatMap(d=>d.stops.map(s=>s.spotSlug).filter(Boolean))))) {
 const s=lSpot(getSpot(slug),'en');
 report.push({slug,description:s.description,hours:s.hours,tips:s.tips,sources:s.sources,showClaims:showsAtSpot(slug).map(({show})=>({show:show.slug,note:lShow(show,'en').filmingSpots.find(p=>p.spotSlug===slug)?.sceneNote}))});
}
for (const locale of locales) {
 const show=lShow(load('../src/lib/data.ts').getShow('when-life-gives-you-tangerines'),locale);
 for (const slug of ['handam-coastal-trail','seopjikoji','seongsan-ilchulbong']) {
   const place=lSpot(getSpot(slug),locale);
   const scene=show.filmingSpots.find(p=>p.spotSlug===slug).sceneNote;
   const lens=load('../src/lib/localize-korea-lens.ts').localizeKoreaLens(load('../src/data/korea-lens.ts').KOREA_LENSES.find(l=>l.slug===show.slug),locale);
   assert(scene.includes(lens.experiences.find(e=>e.placeSlug===slug).screenContext));
   assert(place.description.includes(lens.experiences.find(e=>e.placeSlug===slug).screenContext));
 }
}
assert.equal(routeCopy('cost','zh-hant').includes('费用'),false);
fs.mkdirSync(path.join(root,'tmp/route-review-20261001'),{recursive:true});
fs.writeFileSync(path.join(root,'tmp/route-review-20261001/facts.json'),JSON.stringify(report,null,2));
console.log(`PASS: ${variants} route/locale variants; ${legs} correctly constructed segment links; place evidence, time order and traditional labels.`);
