import type { Locale } from "@/i18n/config";
import type { Show, Spot } from "@/lib/types";
import type { EvidenceRecord } from "./korea-lens";
import copy from "./l10n/screen-visits.json";

export const SCREEN_VISITS = ["bts-arirang", "perfect-crown", "the-kings-warden"] as const;
export type ScreenVisit = typeof SCREEN_VISITS[number];
export const checkedAt = "2026-12-20";
export const isScreenVisit = (slug: string): slug is ScreenVisit =>
  SCREEN_VISITS.some(item => item === slug);

function source(id: string, publisher: string, title: string, url: string,
  sourceType: EvidenceRecord["sourceType"], language = "ko"): EvidenceRecord {
  return { id, publisher, title, url, sourceType, sourceTier: publisher === "아시아경제" || publisher === "매일신문" ? "B" : "A",
    supports: [title], accessedAt: checkedAt, language };
}

export const screenConfig = {
  "bts-arirang": {
    places: ["gwanghwamun-square", "much-seoul"], station: "광화문역",
    addresses: ["서울특별시 종로구 세종대로 172", "서울특별시 종로구 세종대로 198"],
    choices: ["square-and-museum", "square-at-dusk"], minutes: ["90–120", "45–60"],
    region: "seoul", stamp: "SEOUL", related: "kpop-demon-hunters",
    evidence: [
      source("bts-stage", "Netflix", "BTS THE COMEBACK LIVE · Gwanghwamun Square", "https://about.netflix.com/en/news/bts-commands-the-global-stage-as-bts-the-comeback-live-draws-18-million-viewers", "filming", "en"),
      source("square", "서울특별시", "광화문광장 이용 안내", "https://gwanghwamun.seoul.go.kr/ghm/contents/16.do?mid=1009", "place-operations"),
      source("gate", "궁능유적본부", "경복궁 광화문", "https://royal.khs.go.kr/ROYAL/contents/R404000000.do?id=&page=1&schBdcode=gbg&schGroupCode=gbg&schM=list&viewCount=200", "culture"),
      source("metro", "Seoul TOPIS", "Subway fares", "https://topis.seoul.go.kr/openEngSubway.do", "place-operations", "en"),
      source("much-roof", "대한민국역사박물관", "옥상정원", "https://www.much.go.kr/MUCH/contents/M01030200000.do", "place-operations"),
      source("much-hours", "대한민국역사박물관", "관람 안내", "https://www.much.go.kr/MUCH/contents/M01020100000.do", "place-operations"),
    ],
  },
  "perfect-crown": {
    places: ["awon-hanok", "oseong-hanok-village"], station: "전주역",
    addresses: ["전북특별자치도 완주군 소양면 송광수만로 516-7", "전북특별자치도 완주군 소양면 송광수만로 472-23"],
    choices: ["awon-and-village", "awon-only"], minutes: ["120–150", "60–90"],
    region: "jeolla", stamp: "WANJU", related: "twenty-five-twenty-one",
    evidence: [
      source("crown-filming", "아시아경제", "완주 아원고택 촬영 보도", "https://view.asiae.co.kr/article/2026051819091120703", "filming"),
      source("awon", "아원", "갤러리·고택 관람 및 입장료", "https://www.awon.kr/2022/inner.php?sMenu=B5000", "place-operations"),
      source("crown", "Disney+", "21세기 대군부인", "https://www.disneyplus.com/ko-kr/browse/entity-5599fd38-0dda-4ffc-95c1-37610b17e878", "official-title"),
      source("summer", "VisitKorea", "BTS · Wanju, 2019", "https://english.visitkorea.or.kr/svc/contents/contentsView.do?dataSetId=77&menuSn=229&vcontsId=138124", "culture", "en"),
      source("oseong", "한국관광공사", "오성한옥마을", "https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=becaebbf-c984-4ecd-9142-d84ec520e914", "culture"),
    ],
  },
  "the-kings-warden": {
    places: ["cheongnyeongpo", "jangneung-yeongwol", "gwanpungheon"], station: "영월시외버스터미널",
    addresses: ["강원특별자치도 영월군 영월읍 청령포로 133", "강원특별자치도 영월군 영월읍 단종로 190", "강원특별자치도 영월군 영월읍 중앙로 61"],
    choices: ["three-sites-day", "two-sites-day", "overnight"], stopsByChoice: [3, 2, 3], budget: 54600,
    region: "gangwon", stamp: "YEONGWOL", related: "kingdom", bridge: "perfect-crown",
    evidenceByPlace: [["warden-kto", "warden-filming", "warden-title", "yw-cheongnyeongpo", "yw-fees", "yw-bus-out", "yw-bus-back"], ["yw-jangneung", "yw-fees"], ["warden-kto"]],
    evidence: [
      source("warden-kto", "VisitKorea", "Yeongwol and The King’s Warden · Cheongnyeongpo, Jangneung, Gwanpungheon", "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=1589205", "culture", "en"),
      source("warden-filming", "매일신문", "경북도 발표 촬영지 · 문경새재 오픈세트장, 쌍용계곡, 고령 김면 장군 유적지", "https://www.imaeil.com/page/view/2026030814341450523", "filming"),
      source("warden-title", "New York Asian Film Festival", "The King’s Warden · 왕과 사는 남자", "https://www.nyaff.org/nyaff26/films/the-kings-warden", "official-title", "en"),
      source("yw-cheongnyeongpo", "영월군", "청령포 이용시간·휴무", "https://www.yw.go.kr/tour/selectTourCntntsWebView.do?pageUnit=9&pageIndex=1&searchCnd=all&key=559&ctgry=5&tourNo=642", "place-operations"),
      source("yw-fees", "영월군", "관광지 입장료 · 청령포 도선료 포함", "https://www.yw.go.kr/tour/contents.do?key=606", "place-operations"),
      source("yw-bus-out", "영월군대중교통정보", "동서울 → 영월 시외버스 시간표", "https://www.yeongwol-pti.com/index.php?mt=page&mp=p3_1&mm=road&oxid=1&cmd=oneway&subcmd=detail&sp=16395&ep=16542&route=0", "place-operations"),
      source("yw-bus-back", "영월군대중교통정보", "영월 → 동서울 시외버스 시간표·요금", "https://www.yeongwol-pti.com/index.php?mt=page&mp=p3_1&mm=road&oxid=1&cmd=oneway&subcmd=detail&sp=16542&ep=16395&route=0", "place-operations"),
      source("yw-jangneung", "영월군", "장릉 이용시간·휴무", "https://www.yw.go.kr/tour/selectTourCntntsWebView.do?pageUnit=9&pageIndex=1&searchCnd=all&key=559&ctgry=5&tourNo=640", "place-operations"),
    ],
  },
} as const;

type ScreenOptions = { minutes?: readonly string[]; stopsByChoice?: readonly number[]; budget?: number; bridge?: ScreenVisit; evidenceByPlace?: readonly (readonly string[])[] };
export const screenOptions = (slug: ScreenVisit): ScreenOptions => screenConfig[slug];
export const screenStops = (slug: ScreenVisit) => screenOptions(slug).stopsByChoice ?? [2, 1];
export const screenExtra = (slug: ScreenVisit, locale: Locale): Partial<Record<string, string>> => copy[locale][slug];
export function screenEvidenceIds(slug: ScreenVisit): string[][] {
  const evidence = screenConfig[slug].evidence;
  return screenOptions(slug).evidenceByPlace?.map(ids => [...ids])
    ?? [evidence.slice(0, 4), evidence.slice(4)].map(group => group.map(item => item.id));
}

export function screenCopy(slug: ScreenVisit, locale: Locale) {
  const t = copy[locale][slug];
  const config = screenConfig[slug];
  const unit = { en: " min", ko: "분", ja: "分", zh: "分钟", "zh-hant": "分鐘", es: " min" }[locale];
  const x = screenExtra(slug, locale);
  const minutes = screenOptions(slug).minutes;
  const names = [t.name, t.extra, x.third].filter((name): name is string => Boolean(name));
  const journeys = screenStops(slug).map(count => [t.station, ...names.slice(0, count), t.station].join(" → "));
  return { ...t, time: x.timeFull ?? minutes![0] + unit, shortTime: x.timeShort ?? minutes![1] + unit,
    journey: journeys[0],
    shortJourney: journeys[1], journeys,
    planB: t.rain, sourceIds: config.evidence.map(e => e.id) };
}

export function screenShow(slug: ScreenVisit, locale: Locale): Show {
  const t = copy[locale][slug];
  const bts = slug === "bts-arirang";
  const film = slug === "the-kings-warden";
  const x = screenExtra(slug, locale);
  return { ottLabel: x.release, spotsLabel: x.cardPlaces, slug, title: t.title, koreanTitle: copy[locale === "ko" ? "en" : "ko"][slug].title,
    ott: [bts ? "netflix" : film ? "other" : "disney"], category: bts ? "music" : film ? "movie" : "kdrama",
    genres: [bts ? "K-pop" : film ? {en:"Historical", ko:"사극", ja:"時代劇", zh:"历史", "zh-hant":"歷史", es:"Histórico"}[locale] : {en:"Romance", ko:"로맨스", ja:"ロマンス", zh:"爱情", "zh-hant":"愛情", es:"Romance"}[locale]],
    years: "2026", status: "trending", popularity: bts ? 95 : film ? 93 : 94, themeColor: bts ? "night" : film ? "plum" : "forest",
    synopsis: t.claim, whyVisit: t.intro, filmingSpots: [{ spotSlug: screenConfig[slug].places[0], sceneNote: t.claim }] };
}

export function screenVisitForPlace(place: string) {
  return SCREEN_VISITS.find(slug => screenConfig[slug].places.some(id => id === place));
}

export function screenSpot(slug: ScreenVisit, index: number, locale: Locale): Spot {
  const config = screenConfig[slug];
  const t = copy[locale][slug];
  const x = screenExtra(slug, locale);
  const ko = screenExtra(slug, "ko");
  const koreanName = index === 2 ? ko.third! : index ? copy.ko[slug].extra : copy.ko[slug].name;
  const address = config.addresses[index];
  const ids = screenEvidenceIds(slug)[index];
  return { slug: config.places[index], name: index === 2 ? x.third! : index ? t.extra : t.name, koreanName,
    type: index && slug === "perfect-crown" ? "village" : "landmark", region: config.region,
    area: t.area, address, mapQuery: koreanName + " " + address,
    description: index === 2 ? x.whyThird + " " + x.thirdContext : index ? t.whyExtra + " " + t.extraContext : t.intro,
    howToGet: index === 2 ? x.thirdAccess! : index ? t.access : t.outbound,
    hours: index === 2 ? x.thirdHours : index ? t.extraHours : t.hours,
    admission: index === 2 ? x.thirdFee : index ? (slug === "perfect-crown" ? undefined : x.extraFee ?? t.fee) : t.fee,
    tips: index ? [t.rain, t.return] : [t.limit, t.rainShort], checkedAt,
    sources: config.evidence.filter(item => ids.includes(item.id)) };
}
