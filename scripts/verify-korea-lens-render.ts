import { EDITION_PURCHASE_COPY } from "../src/data/edition-purchase-copy";
import { EDITION_ROUTE_COPY } from "../src/data/edition-route-copy";
import { HOME_CITY_COPY } from "../src/data/home-city-copy";
import { HOME_INTRO_COPY } from "../src/data/home-intro-copy";
import assert from "node:assert/strict";
import { KOREA_LENSES, type KoreaLensRecord } from "../src/data/korea-lens";
import { localizeKoreaLens } from "../src/lib/localize-korea-lens";
import type { Locale } from "../src/i18n/config";

const base = process.env.KSPOT_BASE_URL ?? "http://localhost:3002";
const locales: Exclude<Locale, "en">[] = ["ko", "ja", "zh", "es"];

function normalizeHtml(value: string) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&#x27;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("\\u0026", "&")
    .replaceAll("\\\"", '"');
}

function sourceProse(lens: KoreaLensRecord) {
  return [
    lens.dek,
    ...lens.lensThesis,
    ...lens.moments.flatMap((moment) => [moment.context, moment.whyItStays, moment.reality]),
    ...lens.choices.flatMap((choice) => [choice.feeling, choice.promise, choice.choiceNote]),
    ...lens.experiences.flatMap((experience) => [experience.whyHere, experience.screenContext, experience.travelerDecision, ...experience.visitDecisions]),
    ...Object.values(lens.tripCuts).flatMap((stops) => stops.flatMap((stop) => [stop.title, stop.note])),
    ...lens.realityChecks.map((check) => check.status),
  ].filter((value) => value.length >= 45);
}

const jobs = KOREA_LENSES.flatMap((lens) => locales.map((locale) => async () => {
  const response = await fetch(`${base}/${locale}/shows/${lens.slug}`);
  assert.equal(response.status, 200, `${locale}/${lens.slug}: HTTP ${response.status}`);
  const html = normalizeHtml(await response.text());
  const localized = localizeKoreaLens(lens, locale);
  assert.ok(html.includes(localized.presentation.proposition), `${locale}/${lens.slug}: localized proposition missing from render`);
  for (const choice of localized.choices) assert.ok(html.includes(choice.label), `${locale}/${lens.slug}: choice label missing from render: ${choice.id}`);
  if (!["vincenzo", "winter-sonata", "moving", "pachinko"].includes(lens.slug)) {
    const fallback = sourceProse(lens).find((text) => html.includes(text));
    assert.equal(fallback, undefined, `${locale}/${lens.slug}: English prose fallback rendered: ${fallback}`);
  }
}));

const routeChecks: { path: string; text: string }[] = [
  { path: "/ko/pricing", text: "모바일용 10쪽 PDF · 영어판" },
  { path: "/ja/pricing", text: "モバイル対応10ページPDF · 英語版" },
  { path: "/zh/pricing", text: "10页手机适配PDF · 英文版" },
  { path: "/es/pricing", text: "PDF móvil de 10 páginas · edición en inglés" },
  { path: "/ja/planner", text: "心に残った物語は？" },
  { path: "/zh/planner", text: "哪些故事一直留在你心里？" },
  { path: "/es/planner", text: "¿Qué historias se quedaron contigo?" },
  { path: "/ko/spots/hahoe-village", text: "보류" },
  { path: "/ja/spots/hahoe-village", text: "保留" },
  { path: "/zh/spots/hahoe-village", text: "待" },
  { path: "/es/spots/hahoe-village", text: "reserva" },
  { path: "/ja/editions/old-seoul-on-screen/success", text: "完了した決済をまだ確認できません" },
  { path: "/zh/editions/old-seoul-on-screen/success", text: "尚未确认到已完成的付款" },
  { path: "/es/editions/old-seoul-on-screen/success", text: "Aún no hemos podido confirmar" },
];

for (const locale of locales) {
  const purchase = EDITION_PURCHASE_COPY[locale];
  for (const text of [purchase.buy, purchase.format, purchase.delivery, purchase.refund, purchase.limit, purchase.languageNote]) {
    routeChecks.push({ path: `/${locale}/editions/old-seoul-on-screen`, text });
  }
  const route = EDITION_ROUTE_COPY[locale];
  for (const text of [route.startTitle, route.openStart, route.directionsHelp, route.planTitle, ...Object.values(route.planLabels), route.openPlan.rain]) {
    routeChecks.push({ path: `/${locale}/editions/old-seoul-on-screen`, text });
  }
  routeChecks.push({ path: `/${locale}`, text: HOME_CITY_COPY[locale].cityDescriptions.Seoul });
  if (locale !== "ko") {
    routeChecks.push({ path: `/${locale}`, text: HOME_INTRO_COPY[locale].title });
    routeChecks.push({ path: `/${locale}`, text: HOME_INTRO_COPY[locale].editionsIntro });
  }
}
routeChecks.push({ path: "/ko/spots/sewoon-sangga", text: "상점과 작업장이 운영되는 상업 단지" });
routeChecks.push({ path: "/ko/spots/taejongdae", text: "특정 장면 촬영지로 확인된 곳은 아닙니다" });

async function main() {
  for (let index = 0; index < jobs.length; index += 10) {
    await Promise.all(jobs.slice(index, index + 10).map((job) => job()));
  }
  for (const path of new Set(routeChecks.map(check => check.path))) {
    const response = await fetch(`${base}${path}`);
    assert.equal(response.status, 200, `${path}: HTTP ${response.status}`);
    const html = normalizeHtml(await response.text());
    for (const { text } of routeChecks.filter(check => check.path === path)) {
      assert.ok(html.includes(text), `${path}: expected localized text missing: ${text}`);
    }
  }
  console.log(`Rendered localization passed: ${jobs.length} lens pages + ${new Set(routeChecks.map(check => check.path)).size} action/fact routes (${routeChecks.length} text checks)`);
}

void main();
