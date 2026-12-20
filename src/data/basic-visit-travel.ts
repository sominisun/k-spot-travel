import { isScreenVisit, screenConfig, screenCopy, screenExtra } from "./screen-visits";
import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from "@/i18n/config";
import translations from "./l10n/basic-visits.json";
import expanded from "./moving-pachinko-visits.json";

export type BasicVisitSlug = "vincenzo" | "winter-sonata" | "moving" | "pachinko";
export function isBasicVisit(slug: string): slug is BasicVisitSlug {
  return slug === "vincenzo" || slug === "winter-sonata" || slug === "moving" || slug === "pachinko";
}
export const BASIC_TRAVEL_SOURCES = {
  subway: "https://english.seoul.go.kr/policy/transportation/modes-of-transport/subway/",
  admission: "https://www.namisum.com/276",
  access: "https://www.namisum.com/277",
  rail: "https://www.korail.com/file/cubedata/COMMON/jfile/202504/18/2025041819647674665130.xlsx",
  booking: "https://www.korail.com/ticket/main",
};
const EN = {
  vincenzo: {
    outbound: "Accommodation → Euljiro 4-ga, Lines 2 and 5 → Sewoon Cheonggye, 160 Cheonggyecheon-ro. The official tourism reference is Exit 3, about 320 m; check the current walking route.",
    return: "With the market: Jongno 5-ga, Line 1 → accommodation. Short visit: Euljiro 4-ga, Lines 2 and 5 → accommodation. Save a return route with your own accommodation as the destination before leaving.",
    allowance: "The 2–3 hours or 45–60 minutes cover the local visit only. Look up accommodation→Euljiro 4-ga and your finish station→accommodation separately and add both journeys.",
    budget: "Two adult transit-card base fares, KRW 3,100 + food/drink allowance KRW 10,000–20,000 = from KRW 13,100–23,100. Food is an editorial budget, not a verified menu price. Distance surcharges, card purchase and shopping are extra.",
  },
  "winter-sonata": {
    outbound: "Cheongnyangni → ITX-Cheongchun to Gapyeong (about 42 minutes in Nami’s official guide) → local bus or taxi to the mainland wharf (about 5 minutes driving, waiting extra) → about 5 minutes by ferry. Search for 남이섬 매표소/선착장, not the island’s postal address.",
    return: "Island wharf → regular ferry → Gapyeong mainland wharf → bus or taxi → Gapyeong Station → your booked ITX to Cheongnyangni. Check the ferry and train together before boarding. As a planning buffer, start heading to the island wharf at least 60 minutes before your train; allow more for crowds or weather.",
    allowance: "Allow an editorial 3–4 hours for round-trip travel, transfers and waiting from Cheongnyangni. Add 3–4 hours on the island: roughly 6–8 hours total, or 4½–6 hours for the short visit. Accommodation↔Cheongnyangni is extra; missed connections take longer.",
    budget: "From Cheongnyangni: admission + return ITX KRW 30,400 + station↔wharf allowance KRW 10,000–20,000 + food/drink KRW 15,000–25,000 = KRW 55,400–75,400. The last two items are editorial allowances for one person using taxis or other local transport, not fixed fares or verified menu prices. Accommodation transfers and activities extra; add KRW 2,400 from Yongsan. Confirm the final fare when booking.",
  },
};
export function getBasicTravel(slug: string, locale: Locale, choiceId?: string) {
  const common = locale === "en" ? undefined : translations[locale].common;
  const labels = common?.travelLabels ?? ["Getting there", "Getting back", "Round-trip time allowance", "Budget · one adult", "Navigation and booking"];
  if (isScreenVisit(slug)) {
    const t = screenCopy(slug, locale);
    const station = screenConfig[slug].station;
    const links = [{ label: t.station, href: "https://map.naver.com/p/search/" + encodeURIComponent(station) }];
    if (slug === "perfect-crown") links.push(
      { label: t.name + " · 063-241-8195", href: "tel:+82632418195" },
      { label: common?.travelLinks[3] ?? "Rail tickets and timetables", href: BASIC_TRAVEL_SOURCES.booking },
    );
    if (slug === "the-kings-warden") links.push(
      { label: t.name + " · 033-372-1240", href: "tel:+82333721240" },
      { label: screenExtra(slug, locale).busLink!, href: "https://www.yeongwol-pti.com/index.php?mp=p3_1" },
    );
    return { outbound: t.outbound, return: t.return, allowance: t.allowance, budget: t.budget, labels, links };
  }
  if (!isBasicVisit(slug)) return undefined;
  const newer = slug === "moving" || slug === "pachinko";
  const base = newer ? expanded[locale][slug] : locale === "en" ? EN[slug] : translations[locale].guides[slug];
  const stream = slug === "moving" && choiceId === "stream-return" ? expanded[locale].moving.travelByChoice["stream-return"] : undefined;
  const content = { ...base, ...stream };
  const linkLabels = common?.travelLinks ?? ["Find the start station", "Find the return station", "Find the mainland wharf", "Rail tickets and timetables"];
  const studioLinks = {
    en: ["Check studio opening and exhibitions", "Call the studio · confirm your date"],
    ko: ["운영·전시 공식 안내", "스튜디오에 전화 · 방문일 확인"],
    ja: ["公式の営業・展示案内", "施設に電話 · 訪問日を確認"],
    zh: ["官方营业与展览信息", "致电场地 · 确认日期"], "zh-hant": taiwanCopy(["官方营业与展览信息", "致电场地 · 确认日期"]),
    es: ["Apertura y exposiciones oficiales", "Llamar al estudio · confirmar fecha"],
  }[locale];
  const search = (q: string) => `https://map.naver.com/p/search/${encodeURIComponent(q)}`;
  return { ...content, labels, links: slug === "moving" ? [
    { label: linkLabels[0], href: search(choiceId === "stream-return" ? "응암역" : "동대문역") },
    { label: linkLabels[1], href: search(choiceId === "stream-return" ? "응암역" : "동대문역") },
  ] : slug === "pachinko" ? [
    { label: linkLabels[0], href: search("용산역") },
    { label: linkLabels[1], href: search("논산역") },
    { label: studioLinks[0], href: "https://www.sunshinestudio.co.kr/" },
    { label: studioLinks[1], href: "tel:+8218117057" },
    { label: linkLabels[3], href: BASIC_TRAVEL_SOURCES.booking },
  ] : slug === "vincenzo" ? [
    { label: linkLabels[0], href: search("을지로4가역") },
    { label: linkLabels[1], href: search(choiceId === "plaza-only" ? "을지로4가역" : "종로5가역") },
  ] : [
    { label: linkLabels[0], href: search("청량리역") },
    { label: linkLabels[2], href: search("남이섬 매표소 가평") },
    { label: linkLabels[3], href: BASIC_TRAVEL_SOURCES.booking },
  ] };
}
