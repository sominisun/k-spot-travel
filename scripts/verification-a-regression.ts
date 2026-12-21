import assert from "node:assert/strict";
import { KOREA_LENSES, type KoreaLensRecord } from "../src/data/korea-lens";
import { localizeKoreaLens } from "../src/lib/localize-korea-lens";
import { allSpots } from "../src/lib/data";
import { lSpot } from "../src/lib/localize";
import { HOME_CITY_COPY } from "../src/data/home-city-copy";
import { EDITION_PURCHASE_COPY } from "../src/data/edition-purchase-copy";
import { EDITION_ROUTE_COPY } from "../src/data/edition-route-copy";
import { oldSeoulEdition } from "../src/data/old-seoul-edition";
import terms from "./fixtures/verification-a-place-terms.json";
import type { Locale } from "../src/i18n/config";

const locales: Locale[] = ["ko", "ja", "zh", "es"];
function strings(source: unknown, target: unknown, path = ""): [string, string, string][] {
  if (typeof source === "string" && typeof target === "string") return [[path, source, target]];
  if (source && target && typeof source === "object" && typeof target === "object") {
    return Object.entries(source).flatMap(([key, value]) => strings(value, (target as Record<string, unknown>)[key], `${path}.${key}`));
  }
  return [];
}
function checkNames(source: KoreaLensRecord, target: KoreaLensRecord, localeIndex: number) {
  let count = 0;
  for (const [path, english, translated] of strings(source, target)) {
    // Source titles, addresses and map queries are preserved identifiers, not translated prose.
    if (/\.(evidence|sources|seo.keywords|officialAddress|navigationQuery|koreanName|stampLabel|originalTitle)/.test(path)) continue;
    for (const [term, localized] of Object.entries(terms)) {
      if (english.toLowerCase().includes(term.toLowerCase())) {
        assert.match(translated, new RegExp(`${localized[localeIndex]}|${term}`, "i"), `${locales[localeIndex]}/${source.slug}${path}: wrong destination for ${term}`);
        count++;
      }
    }
  }
  return count;
}
let nameReferences = 0;
let facts = 0;
for (const source of KOREA_LENSES) {
  for (const [index, locale] of locales.entries()) {
    const target = localizeKoreaLens(source, locale);
    nameReferences += checkNames(source, target, index);
    assert.deepEqual(target.realityChecks.map(c => c.state), source.realityChecks.map(c => c.state));
    assert.equal(target.fieldChecked, source.fieldChecked);
    for (const [pi, place] of source.places.entries()) {
      assert.equal(target.places[pi].navigationQuery, place.navigationQuery);
      assert.equal(target.places[pi].officialAddress, place.officialAddress);
      for (const [fi, fact] of place.operationalFacts.entries()) {
        const copy = target.places[pi].operationalFacts[fi];
        assert.ok(copy.label.trim() && copy.value.trim());
        assert.deepEqual({ ...copy, label: fact.label, value: fact.value }, fact, `${locale}/${place.slug}: evidence metadata changed`);
        const clocks = (text: string) => text.match(/\b\d{1,2}:\d{2}\b/g)?.sort() ?? [];
        assert.deepEqual(clocks(copy.value), clocks(fact.value), `${locale}/${place.slug}: opening/last-entry time changed`);
        const price = fact.value.match(/(?:KRW\s*|₩)([\d,]+)/)?.[1];
        if (price) {
          assert.ok(copy.value.replace(/[,.]/g, "").includes(price.replaceAll(",", "")), `${locale}/${place.slug}: price changed`);
          assert.match(copy.value, /KRW|₩|원|ウォン|韩元|w[oó]n/i, `${locale}/${place.slug}: won unit lost`);
        }
        facts++;
      }
    }
    for (const choice of target.choices) {
      assert.ok(choice.label.trim());
      assert.ok(target.tripCuts[choice.id]?.length, `${locale}/${target.slug}: choice has no itinerary`);
      for (const id of choice.experienceIds) assert.ok(target.experiences.some(e => e.id === id));
    }
  }
}
const lens = (slug: string, locale: Locale) => localizeKoreaLens(KOREA_LENSES.find(l => l.slug === slug)!, locale);
const notListed = [/명시되지 않음/, /記載なし/, /未列明/, /no indica/];
const returnExcluded = [/왕복.*별도/, /往復.*含みません/, /不含.*往返/, /no incluye.*ida y vuelta/];
for (const [i, locale] of locales.entries()) {
  const cost = lens("when-life-gives-you-tangerines", locale).places.find(p => p.slug === "seopjikoji")!.operationalFacts[0].value;
  assert.match(cost, notListed[i]);
  for (const slug of ["kingdom", "hotel-del-luna", "fight-for-my-way", "bon-appetit-your-majesty"]) {
    const check = lens(slug, locale).realityChecks[1];
    assert.equal(check.state, "editorial");
    assert.match(check.status, returnExcluded[i]);
    assert.doesNotMatch(check.status, /수당|手当|津贴|补贴|asignaciones/i);
  }
  const taejongdae = lSpot(allSpots.find(s => s.slug === "taejongdae")!, locale);
  assert.doesNotMatch(taejongdae.tips.join(" "), /순자|Sun.?ja|スンジャ|善慈|顺子|series loves/i);
  assert.match(taejongdae.tips[1], [/아닙니다/, /確認されていません/, /不是已确认/, /no a una escena/][i]);
  const sewoon = lSpot(allSpots.find(s => s.slug === "sewoon-sangga")!, locale);
  assert.doesNotMatch(JSON.stringify(sewoon), /오락실|ゲームセンター|游乐厅|sala de juegos/);
  assert.match(sewoon.description, /160/);
  const city = HOME_CITY_COPY[locale];
  assert.notEqual(city.citiesKicker, HOME_CITY_COPY.en.citiesKicker);
  for (const name of ["Seoul", "Jeju", "Busan"] as const) assert.notEqual(city.cityDescriptions[name], HOME_CITY_COPY.en.cityDescriptions[name]);
  const product = EDITION_PURCHASE_COPY[locale];
  assert.match(product.format, /10/);
  assert.match(product.format, [/영어판/, /英語版/, /英文版/, /en inglés/][i]);
  assert.match(product.refund, /14/);
  assert.match(product.refund, /hello@kspottravel.com/);
  for (const key of ["buy", "delivery", "refund", "limit", "busy", "error"] as const) assert.notEqual(product[key], EDITION_PURCHASE_COPY.en[key]);
  const route = EDITION_ROUTE_COPY[locale];
  for (const key of ["startTitle", "openStart", "directionsHelp", "planTitle", "planIntro", "mapHelp"] as const) {
    assert.notEqual(route[key], EDITION_ROUTE_COPY.en[key], `${locale}: core free-route action remains English`);
  }
  for (const id of ["rain", "late", "tired"]) {
    assert.notEqual(route.planLabels[id], EDITION_ROUTE_COPY.en.planLabels[id], `${locale}/${id}: alternative label remains English`);
    assert.ok(route.planChanges[id].trim() && route.planGuards[id].trim() && route.openPlan[id].trim());
  }
  for (const record of KOREA_LENSES) {
    const localized = lens(record.slug, locale);
    const itinerary = Object.values(localized.tripCuts).flat().map(stop => `${stop.timeLabel} ${stop.title} ${stop.note}`).join(" ");
    assert.doesNotMatch(itinerary, /수당|手当|津贴|补贴|asignaci[oó]n en el (?:sitio|lugar)/i, `${locale}/${record.slug}: on-site time mistranslated as allowance`);
  }
}
assert.equal(oldSeoulEdition.product.price, "$4.90");
assert.equal(oldSeoulEdition.day.recommendedDays, "Tuesday-Saturday");
assert.equal(oldSeoulEdition.stops[3].address, "160 Cheonggyecheon-ro, Jung-gu, Seoul");
assert.equal(oldSeoulEdition.stops[3].koreanName, "세운청계상가 · 청계천");
assert.match(oldSeoulEdition.stops[3].naverQuery, /160/);
assert.doesNotMatch(JSON.stringify(oldSeoulEdition.stops[3]), /청계천로 159|159 Cheonggyecheon/);

const culinaryKo = lens("culinary-class-wars", "ko");
assert.match(culinaryKo.tripCuts["market-seoul"].at(-1)!.note, /시장 밖/);
assert.match(culinaryKo.realityChecks[1].status, /예약 채널/);
const culinaryZh = lens("culinary-class-wars", "zh");
assert.match(culinaryZh.choices.find(choice => choice.id === "chef-table-seoul")!.choiceNote, /出发前.*预订渠道/);
assert.doesNotMatch(culinaryZh.realityChecks[1].status, /现场检查/);
const squidJa = lens("squid-game", "ja");
const transitJa = squidJa.choices.find(choice => choice.id === "transit-seoul")!;
assert.match(`${transitJa.cue} ${transitJa.routeSummary}`, /ソンス/);
assert.doesNotMatch(`${transitJa.cue} ${transitJa.routeSummary}`, /城北洞/);
assert.equal(lens("welcome-to-samdal-ri", "ja").realityChecks[2].status, "Visit Jejuの公式情報で確認済み");
assert.match(lens("hometown-cha-cha-cha", "ko").tripCuts["market-neighbors"][0].note, /끝자리가 1.*6/);
assert.match(lens("kingdom", "ko").tripCuts["mungyeong-set"][0].note, /세트장 출입 제한/);
assert.match(lens("itaewon-class", "ko").realityChecks[2].status, /촬영 장면으로 확인된 곳이 아님/);
assert.match(lens("kpop-demon-hunters", "ja").choices.find(choice => choice.id === "old-walls")!.choiceNote, /10:00以降/);
assert.equal(lens("lovely-runner", "es").tripCuts["everyday-summer"][0].timeLabel, "A FINALES DE LA MAÑANA");
assert.equal(lens("twenty-five-twenty-one", "es").tripCuts["whole-youth"][0].timeLabel, "A FINALES DE LA MAÑANA");
// Mutation checks: demonstrate rejection of the actual geographic and certainty regressions.
const sourceGoblin = KOREA_LENSES.find(l => l.slug === "goblin")!;
const wrongTemple = structuredClone(lens("goblin", "zh"));
wrongTemple.tripCuts["winter-forest"][2].title = "雪岳寺";
assert.throws(() => checkNames(sourceGoblin, wrongTemple, 2), /wrong destination/);
assert.throws(() => assert.match("일반 입장료 없음; 주차 요금 있음", notListed[0]));
assert.throws(() => assert.match("현장 수당은 편집용입니다", returnExcluded[0]));
console.log(`Verification A regression passed: ${nameReferences} source-aligned name references, ${facts} operational facts, 80 translated choices/records, purchase/search in 4 languages, 3 rejected mutations.`);
