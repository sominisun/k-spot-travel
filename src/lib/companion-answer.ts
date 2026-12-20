import { Converter } from "opencc-js/t2cn";
const simplify = Converter({ from: "tw", to: "cn" });
import { lensVisitHref } from "./lens-links";
import type { Locale } from "@/i18n/config";
import { allShows, allSpots, allRoutes, allRestaurants } from "@/lib/data";
import { lShow, lSpot, lRoute, lRestaurant } from "@/lib/localize";
import { getGuideDecision } from "@/data/guide-decisions";
import { getKoreaLens, KOREA_LENSES } from "@/data/korea-lens";
import { localizeKoreaLens } from "@/lib/localize-korea-lens";
import { getCoursePractical, practicalHubName } from "@/data/course-practical";
import { getBasicTravel } from "@/data/basic-visit-travel";
import { placeDecisionReview } from "@/data/place-decision-review";
import { EDITION_OPERATIONS } from "@/data/edition-operations-copy";
import { EDITION_ROUTE_COPY } from "@/data/edition-route-copy";
import copyData from "@/data/l10n/companion-copy.json";
import type { CompanionClientContext } from "./companion-context";

const locales: Locale[] = ["en", "ko", "ja", "zh", "zh-hant", "es"];
const fold = (s: string) => simplify(s).toLowerCase().replace(/[’']/g, "").replace(/[^\p{L}\p{N}]/gu, "");
const TOPICS: [RegExp, string][] = [
  [/airport|incheon airport|arex|공항|空港|机场|機場|aeropuerto/i, "airport-to-seoul"],
  [/t.?money|subway|metro|지하철|교통카드|地下鉄|地铁|交通卡/i, "tmoney-and-subway"],
  [/esim|e-sim|sim card|wifi|유심|통신|通信|上网|internet/i, "sim-esim-apps"],
  [/tax refund|currency|cash|foreign card|환전|해외.?카드|현금|면세|両替|現金|退税|银行卡|efectivo|tarjeta/i, "money-cards-tax-refund"],
  [/catchtable|restaurant reserv|식당.?예약|レストラン.*予約|餐厅.*预[约訂]|reserva.*restaurante/i, "booking-restaurants-catchtable"],
  [/first time|first visit|초행|처음|初めて|初次|第一次|primera vez/i, "how-to-plan-kdrama-trip"],
  [/etiquette|manners|예절|マナー|礼仪|modales/i, "korea-travel-etiquette"],
  [/photo.*permission|photo.*etiquette|촬영.?예절|사진.*허락|撮影.*マナー|拍照|permiso.*foto/i, "filming-location-photo-etiquette"],
  [/hanbok|한복|韓服|韩服/i, "hanbok-rental-palace-day"],
  [/jjimjil|sauna|찜질|サウナ|汗蒸/i, "jjimjilbang-first-timer"],
  [/concert|콘서트|コンサート|演唱会|concierto/i, "kpop-concert-tickets"],
  [/best time|season|계절|여행.?시기|季節|季节|temporada/i, "best-time-to-visit-korea"],
  [/beauty|cosmetic|화장품|뷰티|化粧品|美妆|cosmético/i, "kbeauty-shopping-seoul"],
  [/korean food|food budget|한국.?음식|먹거리|韓国料理|韩国料理|comida coreana/i, "kdrama-food-bucket-list"],
  [/\bdmz\b|비무장|非武装/i, "dmz-tour-guide"],
  [/picnic|han river|피크닉|한강|漢江|汉江|río han/i, "han-river-picnic"],
  [/jeonju|전주|全州/i, "jeonju-hanok-day-trip"],
  [/busan|부산|釜山/i, "busan-set-jetting"],
  [/nightlife|after dark|심야|야간|深夜|夜生活|nocturn/i, "seoul-after-dark"],
];
const intents = (q: string) => ({
  budget: /budget|cost|price|비용|예산|가격|料金|予算|費用|费用|预算|价格|presupuesto|coste|costo|precio/i.test(q),
  travel: /return|back|transport|direction|how.*get|귀환|돌아|가는|이동|교통|帰り|帰る|行き方|アクセス|返回|回程|交通|regres|volver|llegar|transporte/i.test(q),
  rain: /\brain\w*|wet weather|우천|비가|비\s*(?:오는|오면|올)|빗길|雨|lluvia|llueve/i.test(q),
  confirmed: /confirm|verified|filming|실제|확인|촬영|검증|確認|ロケ|核实|拍摄|rodaje|verific/i.test(q),
  access: /wheelchair|stroller|step.free|휠체어|유모차|무장애|車椅子|ベビーカー|轮椅|婴儿车|silla de ruedas|carrito/i.test(q),
  live: /today|right now|available now|오늘|지금.*영업|실시간|今日|今.*営業|今天|实时|hoy|ahora/i.test(q),
});
type Entity = { kind: "shows" | "spots" | "guide" | "editions"; slug: string };
const ALIASES: Record<string, string[]> = { "aston-house-walkerhill": ["Aston House", "아스톤하우스", "アストンハウス"], "when-life-gives-you-tangerines": ["폭싹", "Tangerines"], "culinary-class-wars": ["흑백요리사"], "squid-game": ["오징어게임"] };
const catalog = [
  ...allShows.map(s => ({ kind: "shows" as const, slug: s.slug, aliases: [s.slug.replaceAll("-", " "), s.title, s.koreanTitle, ...(ALIASES[s.slug] ?? []), ...locales.map(l => lShow(s, l).title)] })),
  ...allSpots.map(s => ({ kind: "spots" as const, slug: s.slug, aliases: [s.slug.replaceAll("-", " "), s.name, s.koreanName ?? "", ...(ALIASES[s.slug] ?? []), ...locales.map(l => lSpot(s, l).name)] })),
];
function explicitEntity(q: string): Entity | undefined {
  const normalized = fold(q);
  const matches = catalog.flatMap(e => e.aliases.filter(a => (fold(a).length >= 3 || /[가-힣一-鿿ぁ-ヿ]/.test(a) && fold(a).length >= 2) && normalized.includes(fold(a))).map(a => ({ ...e, score: fold(a).length })));
  matches.sort((a, b) => b.score - a.score);
  if (matches[0]) return matches[0];
  if (/old seoul|올드.?서울|서울 하루|旧ソウル|老首尔/i.test(q)) return { kind: "editions", slug: "old-seoul-on-screen" };
  const topic = TOPICS.find(([re]) => re.test(q));
  return topic ? { kind: "guide", slug: topic[1] } : undefined;
}
function pathEntity(path: string): Entity | undefined {
  const m = path.match(/^\/(?:en\/|ko\/|ja\/|zh\/|zh-hant\/|es\/)?(shows|spots|guide|editions)\/([a-z0-9-]+)(?:[/?#]|$)/);
  return m ? { kind: m[1] as Entity["kind"], slug: m[2] } : undefined;
}
export function companionAnswer(query: string, locale: Locale, context: CompanionClientContext, history: string[] = []) {
  if (locale === "zh-hant") query = simplify(query);
  const copy = copyData[locale];
  const flags = intents(query);
  const links: { label: string; href: string }[] = [];
  const add = (label: string, href: string) => { if (!links.some(l => l.href === href)) links.push({ label, href }); };
  const finish = (reply: string, entity?: Entity) => ({ reply, links: links.slice(0, 4), followups: entity ? copy.followups : copy.starter, topic: entity ? `${entity.kind}/${entity.slug}` : undefined });
  if (/refund|download.*(?:fail|not|can't)|paid.*(?:not|can't)|환불|다운로드.*(?:안|실패)|결제.*(?:안|오류)|返金|ダウンロード.*(?:でき|失敗)|退款|下载.*(?:不了|失败)|reembolso|descarg.*(?:no|falla)/i.test(query)) {
    add(copy.labels.support, "/contact?topic=edition"); return finish(copy.support);
  }
  if (/privacy|cookie|personal data|개인정보|쿠키|プライバシー|クッキー|隐私|个人信息|privacidad/i.test(query)) {
    add(copy.labels.source, "/privacy-policy"); return finish(copy.privacy);
  }
  if (/paid pdf|trip edition|subscription|유료|구독|有料|订阅|付费|suscrip|(?:free|무료|無料|免费|gratis).*(?:guide|pdf|lens|paid|가이드|차이|有料|付费|pago|difer)|(?:guide|pdf|lens).*(?:free|무료|無料|免费|gratis)/i.test(query) && !flags.rain) {
    add(copy.labels.lens, "/planner"); add("Trip Edition 01 · Old Seoul", "/editions/old-seoul-on-screen"); return finish(copy.product);
  }
  if (/saved|my lens|selected|저장|내 렌즈|고른 작품|選んだ|保存|收藏|所选|所選|guardad|seleccionad/i.test(query)) {
    const ids = [...context.savedIds, ...(context.myLens?.selected ?? [])];
    for (const s of allShows.filter(s => ids.includes(s.slug) || ids.includes(`show:${s.slug}`))) add(lShow(s, locale).title, `/shows/${s.slug}`);
    for (const s of allSpots.filter(s => ids.includes(s.slug) || ids.includes(`spot:${s.slug}`))) add(lSpot(s, locale).name, `/spots/${s.slug}`);
    for (const r of allRoutes.filter(r => ids.includes(`route:${r.slug}`))) add(lRoute(r, locale).title, `/routes/${r.slug}`);
    for (const r of allRestaurants.filter(r => ids.includes(`food:${r.slug}`))) add(lRestaurant(r, locale).name, `/food/${r.slug}`);
    for (const baseLens of KOREA_LENSES) {
      const lens = localizeKoreaLens(baseLens, locale);
      for (const choice of lens.choices.filter(c => ids.includes(`lens:${lens.slug}:${c.id}`))) add(`${lens.title} · ${choice.label}`, lensVisitHref(lens.slug, choice.id));
    }
    const hasItems = links.length > 0;
    const names = links.map(l => l.label).slice(0, 3).join(" · ");
    add(copy.labels.lens, "/planner"); add(copy.labels.saved, "/saved");
    return finish(`${hasItems ? `${copy.saved}\n\n${names}` : copy.savedEmpty}`);
  }
  const direct = explicitEntity(query);
  const followup = Object.values(flags).some(Boolean) || /monday|sunday|late|tired|transfer|월요일|일요일|늦|피로|환승|月曜|日曜|遅|疲|換乘|换乘|乗り換え|周[一日]|星期[一日]|迟|lunes|domingo|tarde|cansad|traslado/i.test(query);
  const entity = direct ?? (followup ? [...history].reverse().map(explicitEntity).find(Boolean) ?? pathEntity(context.path) : undefined);
  const prefix = [flags.live ? copy.live : "", flags.access ? copy.access : ""].filter(Boolean).join("\n\n");
  const withPrefix = (text: string) => [prefix, text].filter(Boolean).join("\n\n");
  if (entity?.kind === "guide") {
    const d = getGuideDecision(entity.slug, locale);
    if (d) {
      const parts = [d.copy.intro];
      if (flags.budget) parts.push(d.copy.budget);
      if (flags.rain) parts.push(d.copy.weather);
      if (flags.travel) parts.push(d.copy.fit, d.copy.return);
      if (flags.confirmed) parts.push(d.copy.detail);
      if (parts.length === 1) parts.push(d.copy.fit, d.copy.steps[0]);
      add(d.copy.title, `/guide/${entity.slug}`);
      for (const s of d.sources.slice(0, 2)) add(`${copy.labels.source} · ${s.publisher}`, s.url);
      return finish(withPrefix(`${parts.join("\n\n")}\n\n${copy.labels.checked}: ${d.checkedAt}`), entity);
    }
  }
  if (entity?.kind === "editions" && entity.slug === "old-seoul-on-screen") {
    const ops = EDITION_OPERATIONS[locale], route = EDITION_ROUTE_COPY[locale];
    const plan = flags.rain ? "rain" : /late|늦|遅|迟|tarde/i.test(query) ? "late" : /tired|fatigue|피로|疲|cansad/i.test(query) ? "tired" : undefined;
    const parts: string[] = [];
    if (flags.budget) parts.push(ops.facts[2]);
    if (/monday|월요일|月曜|星期一|周一|lunes/i.test(query)) parts.push(ops.monday);
    if (/sunday|일요일|日曜|星期日|周日|domingo/i.test(query)) parts.push(ops.sunday);
    if (plan) {
      const namedSummary = route.planSummaries[plan].replace(/\b0([1-4])\b/g, (_, n) => route.stopNames[Number(n) - 1]).replace(/\bM\b/g, route.craftMuseum);
      parts.push(route.planChanges[plan], namedSummary, route.planGuards[plan]);
    }
    if (flags.travel || /transfer|환승|換乘|换乘|乗り換え|traslado/i.test(query)) parts.push(route.transferNotes[0]);
    if (flags.confirmed && !flags.budget) parts.push(...route.stopContexts);
    if (!parts.length) parts.push(...ops.facts);
    add(copy.labels.guide, `/editions/old-seoul-on-screen${plan ? `?plan_b=${plan}#day-plan-b` : "#free-trip-cut"}`);
    return finish(withPrefix(parts.join("\n\n")), entity);
  }
  if (entity?.kind === "spots") {
    const source = allSpots.find(s => s.slug === entity.slug);
    if (source) {
      const s = lSpot(source, locale), review = placeDecisionReview(s.slug);
      const parts = [s.name, s.description, review ? review.copy[locale].visit : s.tips[0]];
      if (flags.budget) parts.push(s.admission ?? "");
      if (flags.travel) parts.push(s.howToGet);
      if (flags.rain) parts.push(review?.copy[locale].weather ?? s.tips[s.tips.length - 1]);
      add(s.name, `/spots/${s.slug}`);
      for (const ref of s.sources?.slice(0, 2) ?? []) add(`${copy.labels.source} · ${ref.publisher}`, ref.url);
      if (s.checkedAt) parts.push(`${copy.labels.checked}: ${s.checkedAt}`);
      return finish(withPrefix(parts.filter(Boolean).join("\n\n")), entity);
    }
  }
  if (entity?.kind === "shows") {
    const source = allShows.find(s => s.slug === entity.slug);
    if (source) {
      const s = lShow(source, locale), baseLens = getKoreaLens(s.slug);
      const lens = baseLens ? localizeKoreaLens(baseLens, locale) : undefined;
      const parts = [s.title, s.whyVisit];
      if (lens && flags.confirmed) parts.push(...lens.realityChecks.map(r => `${r.label}: ${r.status}`));
      if (lens && !flags.confirmed) parts.push(...lens.choices.map(c => `${c.label}: ${c.choiceNote}`));
      add(s.title, `/shows/${s.slug}`);
      if (lens && (flags.budget || flags.travel || flags.rain)) {
        parts.splice(1);
        for (const choice of lens.choices) {
          const basic = getBasicTravel(lens.slug, locale, choice.id);
          const practical = getCoursePractical(lens, choice, locale);
          const details = [choice.label];
          if (basic) {
            if (flags.budget) details.push(basic.budget);
            if (flags.travel) details.push(basic.outbound, basic.return, basic.allowance);
          }
          if (practical) {
            if (flags.budget) details.push(practical.copy.cost, practical.weather === "booking" ? practical.copy.booking : practical.copy.food, ...practical.admissions.map(f => `${f.place}: ${f.value}`));
            if (flags.travel) details.push(`${practical.start.label} → ${practical.finish.label} → ${practicalHubName(practical.returnHub, locale)}`, practical.accessNote?.text ?? practical.copy.return);
            if (flags.rain) details.push(practical.copy.weatherCopy[practical.weather]);
          } else if (flags.rain) {
            details.push(...choice.experienceIds.flatMap(id => lens.experiences.find(e => e.id === id)?.visitDecisions ?? []).slice(-2));
          }
          parts.push(details.join("\n"));
        }
      }
      return finish(withPrefix(parts.join("\n\n")), entity);
    }
  }
  add(copy.labels.choose, "/shows"); add(copy.labels.lens, "/planner"); add(copy.labels.support, "/contact");
  return finish(withPrefix(flags.budget || flags.travel || flags.rain || flags.confirmed ? copy.clarify : copy.noMatch));
}
