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

const { allSpots, allShows } = load('../src/lib/data.ts');
const { lSpot, lShow } = load('../src/lib/localize.ts');
const reviews = load('../src/data/l10n/place-decision-review.json');
const { placeDirectionsAvailable } = load('../src/data/place-decision-review.ts');
const { adsenseClient, adsTxt } = load('../src/lib/adsense-config.ts');
const { permitsAds, setAdConsent, adConsentAllowed } = load('../src/lib/ad-consent.ts');
const { adEligiblePath } = load('../src/lib/monetization-policy.ts');
const locales = ['en','ko','ja','zh','es'];
assert.equal(Object.keys(reviews).length, 21);
for (const [slug, review] of Object.entries(reviews)) {
  const raw = allSpots.find(x => x.slug === slug);
  assert(raw, slug);
  assert(review.sources.length > 0, slug);
  assert.equal(new Set(review.sources.map(x => x.url)).size, review.sources.length, slug);
  // hahoe.or.kr closes https connections (checked 2026-12-20); its notice opens over http only.
  review.sources.forEach(x => assert.equal(new URL(x.url).protocol, new URL(x.url).hostname === 'www.hahoe.or.kr' ? 'http:' : 'https:'));
  for (const locale of locales) {
    const copy = review.copy[locale];
    const spot = lSpot(raw, locale);
    assert.equal(spot.description, copy.claim);
    assert.equal(spot.howToGet, copy.travel);
    assert.equal(spot.admission, copy.budget);
    assert.equal(spot.hours, undefined, `${slug}: stale hours retained`);
    assert.deepEqual(spot.tips, [copy.visit, copy.weather]);
    assert.deepEqual(spot.sources, review.sources);
    assert.equal(spot.checkedAt, review.checkedAt);
    for (const field of ['claim','visit','travel','budget','weather']) {
      assert(copy[field].trim().length > 10, `${slug}/${locale}/${field}`);
      if (locale !== 'en') assert.notEqual(copy[field], review.copy.en[field]);
    }
    for (const show of allShows) {
      const linked = lShow(show,locale).filmingSpots.find(x=>x.spotSlug===slug);
      if (linked) assert.equal(linked.sceneNote, copy.claim, `${slug}/${locale}: stale scene note`);
    }
  }
}
assert.equal(placeDirectionsAvailable('saseungbongdo-island'), false);
assert.equal(placeDirectionsAvailable('gwangnyeong-ri-village'), false);
assert.equal(placeDirectionsAvailable('paradise-city-incheon'), true);
for (const invalid of [undefined,'','pub-1234567890123456','ca-pub-0000000000000000','ca-pub-123','ca-pub-1234567890123456<script>']) assert.equal(adsenseClient(invalid),'');
const fixture = 'ca-pub-1234567890123456'; // Test fixture only, never deployment configuration.
assert.equal(adsenseClient(` ${fixture} `), fixture);
assert.equal(adsTxt(''), null);
assert.equal(adsTxt(fixture), ['google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0', ''].join(String.fromCharCode(10)));
const consent = {cmpStatus:'loaded',eventStatus:'useractioncomplete',purpose:{consents:{1:true,3:true,4:true}},vendor:{consents:{755:true}}};
assert.equal(permitsAds(consent,true),true);
assert.equal(permitsAds({...consent,eventStatus:'tcloaded'},true),true);
for(const bad of [undefined,{}, {...consent,cmpStatus:'error'}, {...consent,eventStatus:'cmpuishown'}, {...consent,purpose:{consents:{1:false,3:true,4:true}}}, {...consent,purpose:{consents:{1:true,3:false,4:true}}}, {...consent,vendor:{consents:{755:false}}}]) assert.equal(permitsAds(bad,true),false);
assert.equal(permitsAds(consent,false),false);
assert.equal(adConsentAllowed(),false);
setAdConsent(true); assert.equal(adConsentAllowed(),true);
setAdConsent(false); assert.equal(adConsentAllowed(),false);
assert.equal(permitsAds({cmpStatus:'loaded',eventStatus:'tcloaded',gdprApplies:false},true),true);
assert.equal(permitsAds({cmpStatus:'loaded',eventStatus:'cmpuishown',gdprApplies:false},true),false);
assert.equal(permitsAds({...consent,gdprApplies:true,vendor:{consents:{755:false}}},true),false);
for(const locale of locales) {
 for(const p of ['','guide','guide/airport-to-seoul','shows','shows/goblin','spots/aston-house-walkerhill','routes/seoul-kdrama-classics','food/tosokchon-samgyetang']) assert.equal(adEligiblePath(`/${locale}${p&&'/'+p}`),true,p);
 for(const p of ['planner','saved','quiz','map','beauty','about','pricing','privacy-policy','terms','editions','editions/old-seoul-on-screen','editions/old-seoul-on-screen/success','contact']) assert.equal(adEligiblePath(`/${locale}/${p}`),false,p);
}
assert.equal(adEligiblePath('/xx/guide/airport-to-seoul'),false);
const { GET } = load('../src/app/ads.txt/route.ts');
const previous = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
try {
 delete process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
 assert.equal(GET().status,404);
 process.env.NEXT_PUBLIC_ADSENSE_CLIENT=fixture;
 const response = GET();
 assert.equal(response.status,200);
 assert.equal(await response.text(),adsTxt(fixture));
} finally { if(previous===undefined) delete process.env.NEXT_PUBLIC_ADSENSE_CLIENT; else process.env.NEXT_PUBLIC_ADSENSE_CLIENT=previous; }
console.log(JSON.stringify({places:21,localizations:105,adsense:'ID, ads.txt, consent and page policy PASS'}));
