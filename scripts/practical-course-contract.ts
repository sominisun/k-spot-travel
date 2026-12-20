import assert from 'node:assert/strict';
import { KOREA_LENSES } from '../src/data/korea-lens';
import { getCoursePractical, COURSE_PRACTICAL, PRACTICAL_COPY } from '../src/data/course-practical';
import { getBasicTravel, isBasicVisit } from '../src/data/basic-visit-travel';
import { localizeKoreaLens } from '../src/lib/localize-korea-lens';
import { oldSeoulChoiceMatch } from '../src/lib/lens-route';
import { EDITION_OPERATIONS } from '../src/data/edition-operations-copy';
import { EDITION_ROUTE_COPY } from '../src/data/edition-route-copy';
import edition from '../src/data/old-seoul-edition.json';
import type { Locale } from '../src/i18n/config';
const locales: Locale[] = ['en','ko','ja','zh','es'];
let cases=0;
for (const source of KOREA_LENSES) for (const locale of locales) {
  const lens=localizeKoreaLens(source,locale);
  for(const choice of lens.choices) {
    if(isBasicVisit(lens.slug)) assert.ok(getBasicTravel(lens.slug,locale,choice.id)?.return);
    else {
      const info=getCoursePractical(lens,choice,locale);
      assert.ok(info,`${locale}/${lens.slug}/${choice.id}: practical route missing`);
      assert.ok(info.start.label && info.start.query && info.finish.label && info.finish.query);
      assert.ok(info.hub && info.returnHub && info.copy.weatherCopy[info.weather]);
      assert.ok(info.sources.length,`${lens.slug}: no route source`);
      assert.ok(info.copy.food.includes('15,000') && info.copy.food.includes('25,000'));
      if(locale!=='en') for(const key of ['go','return','food','cost','basis'] as const) assert.notEqual(info.copy[key],PRACTICAL_COPY.en[key]);
      if(info.access!=='city') assert.equal(oldSeoulChoiceMatch(lens,choice),undefined,`${lens.slug}: wrong-region paid CTA`);
    }
    cases++;
  }
}
for(const [slug,choices] of Object.entries(COURSE_PRACTICAL)) {
  const lens=KOREA_LENSES.find(l=>l.slug===slug)!;
  assert.deepEqual(Object.keys(choices).sort(),lens.choices.map(c=>c.id).sort(),`${slug}: stale choice coverage`);
}
const clocks=(value:string)=>value.match(/\d{1,2}:\d{2}/g)?.sort()??[];
const january=[/Jan(?:uary)? 1/i,/1월 1일/,/1月1日/,/1月1日/,/1 de enero/];
const holidays=[/holiday/i,/공휴일/,/祝日/,/公共假日/,/festiv/];
for(const [i,locale] of locales.entries()) {
 const o=EDITION_OPERATIONS[locale];
 assert.equal(o.hours.length,edition.stops.length);assert.equal(o.prices.length,edition.stops.length);
 assert.match(o.rainGuard,january[i]);assert.match(o.rainGuard,holidays[i]);assert.match(o.rainGuard,/04/);
 assert.equal(EDITION_ROUTE_COPY[locale].planGuards.rain,o.rainGuard);
 assert.deepEqual(clocks(o.museum),clocks(EDITION_OPERATIONS.en.museum));
 assert.notEqual(o.labels[4],o.labels[5]);
}
function checkSewoon(data:typeof edition) {
 const route=data.mapReview.routes.find(r=>r.id==='market-sewoon')!;
 for(const mode of route.modes) {
   assert.ok(mode.url);
   const url=decodeURIComponent(mode.url);
   assert.match(url,/청계천로 160/);assert.doesNotMatch(url,/13304079|청계천로 159/);
 }
 assert.equal(route.modes[0].minutes,7);assert.equal(route.modes[0].meters,417);
}
checkSewoon(edition);
const broken=structuredClone(edition);broken.mapReview.routes.find(r=>r.id==='market-sewoon')!.modes[0].url='https://map.naver.com/p/directions/13304079';
assert.throws(()=>checkSewoon(broken));
assert.throws(()=>assert.match(EDITION_OPERATIONS.ko.rainGuard.replace('1월 1일',''),january[1]));
const find=(slug:string)=>KOREA_LENSES.find(l=>l.slug===slug)!;
const squid=find('squid-game');
assert.equal(getCoursePractical(squid,squid.choices[0],'en')!.finish.query,'서울숲역');
const vincenzo=find('vincenzo');
assert.ok(vincenzo.choices.some(c=>oldSeoulChoiceMatch(vincenzo,c)?.slug==='sewoon-cheonggye'));
for(const locale of locales) {
 const kingdom=localizeKoreaLens(find('kingdom'),locale);
 assert.equal(kingdom.places[0].operationalFacts[0].checkedAt,'2026-09-20');
 const garden=localizeKoreaLens(find('bon-appetit-your-majesty'),locale).places.find(p=>p.slug==='byukchoji-gardens')!;
 assert.deepEqual(clocks(garden.operationalFacts[0].value),[],`${locale}: stale fixed garden hours`);
}
console.log(`Unified practical contract passed: ${cases} choice/locale cases; 5-language edition guards; corrected map destination; region-safe paid matching; 2 rejected mutations.`);
