"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { SourcedImage } from "@/components/SourcedImage";
import { Icon } from "@/components/ui";
import { l, type Locale } from "@/i18n/config";
import {
  MY_LENS_EVENT,
  myLensSnapshot,
  saveKoreaLens,
  savedKoreaLens,
} from "@/lib/client-store";
import { consentAccepted, subscribeToConsent } from "@/lib/consent";
import { ANALYTICS_EVENTS, emitAnalyticsEvent, type AnalyticsEventName } from "@/lib/analytics-events";
import type {
  KoreaLensMood,
  KoreaLensPace,
  KoreaLensProfile,
  KoreaLensRegion,
  KoreaLensTheme,
} from "@/data/korea-lens-profiles";
import styles from "./MyLens.module.css";

export interface MyLensShow extends KoreaLensProfile {
  title: string;
  koreanTitle: string;
  years: string;
}

type ResultId = "slow-coast" | "table-neighborhood" | "tender-city" | "memory-route" | "city-pulse" | "between-scenes";

type Copy = {
  kicker: string;
  title: string;
  intro: string;
  privateNote: string;
  howKicker: string;
  howTitle: string;
  steps: string[];
  chooseKicker: string;
  chooseTitle: string;
  chooseHint: string;
  search: string;
  selected: string;
  minimum: string;
  ready: string;
  maximum: string;
  savedLens: string;
  resume: string;
  generate: string;
  generatingHint: string;
  resultKicker: string;
  resultTitles: Record<ResultId, string>;
  resultIntro: string;
  why: string;
  theme: string;
  mood: string;
  pace: string;
  city: string;
  connection: string;
  recommendations: string;
  lens: string;
  cityGuide: string;
  trip: string;
  openLens: string;
  exploreCity: string;
  openTrip: string;
  tripOfferCopy: string;
  tripOfferMeta: string[];
  tripOfferProof: string;
  tripPriceNote: string;
  secondaryRecommendations: string;
  save: string;
  saved: string;
  share: string;
  shared: string;
  reset: string;
  localOnly: string;
};

const EN: Copy = {
  kicker: "MY KOREA LENS",
  title: "Find the Korea your watchlist keeps choosing.",
  intro: "Pick three to five titles. We compare their editorial tags, show the overlap, and connect it to one Lens, one city, and one Trip Edition.",
  privateNote: "No account. Your saved result stays in this browser.",
  howKicker: "HOW IT WORKS",
  howTitle: "A taste map, not a personality test.",
  steps: ["Pick 3–5 titles", "See the shared signals", "Choose what to open next"],
  chooseKicker: "STEP 1 · YOUR WATCHLIST",
  chooseTitle: "Which stories stayed with you?",
  chooseHint: "Choose for feeling, setting, or curiosity. There is no wrong combination.",
  search: "Search these titles",
  selected: "selected",
  minimum: "Choose at least 3 titles",
  ready: "Your Lens is ready",
  maximum: "Maximum 5 — remove one to change the mix",
  savedLens: "Saved on this device",
  resume: "Open saved Lens",
  generate: "Reveal My Korea Lens",
  generatingHint: "We use visible editorial tags. The same selection always returns the same result.",
  resultKicker: "YOUR KOREA LENS",
  resultTitles: {
    "slow-coast": "The Slow Coast Lens",
    "table-neighborhood": "The Table & Neighborhood Lens",
    "tender-city": "The Tender City Lens",
    "memory-route": "The Memory Route Lens",
    "city-pulse": "The City Pulse Lens",
    "between-scenes": "The Between Scenes Lens",
  },
  resultIntro: "Your titles point to a shared way of moving through Korea.",
  why: "Why this result",
  theme: "Shared theme",
  mood: "Shared feeling",
  pace: "Natural pace",
  city: "Strongest place signal",
  connection: "The overlap comes from",
  recommendations: "Continue with three useful choices",
  lens: "Korea Lens",
  cityGuide: "City",
  trip: "Trip Edition",
  openLens: "Open this Lens",
  exploreCity: "Explore this city",
  openTrip: "Take this one-day edition",
  tripOfferCopy: "Turn your Lens into one walkable Seoul day with exact transfers, Korean address cards, map QR codes and fallback versions.",
  tripOfferMeta: ["10-page mobile-ready PDF", "Instant download · no account", "14-day refund before download"],
  tripOfferProof: "Route and operating notes checked 09 Sep 2026",
  tripPriceNote: "one-time purchase",
  secondaryRecommendations: "Prefer to keep exploring for free?",
  save: "Save My Lens",
  saved: "Saved to this device",
  share: "Share result",
  shared: "Link copied",
  reset: "Choose again",
  localOnly: "Saving uses local browser storage only. Sharing puts your selected title slugs in the link.",
};

const KO: Copy = {
  ...EN,
  kicker: "나의 KOREA LENS",
  title: "내 시청 목록이 계속 선택하는 한국을 찾아보세요.",
  intro: "작품 3~5개를 고르면 편집 태그의 공통점을 찾아 하나의 Lens, 하나의 도시, 하나의 Trip Edition으로 연결합니다.",
  privateNote: "로그인은 필요 없습니다. 저장 결과는 이 브라우저에만 남습니다.",
  howKicker: "이용 방법",
  howTitle: "성격 테스트가 아니라 취향 지도입니다.",
  steps: ["작품 3~5개 선택", "겹치는 신호 확인", "다음 여행 선택"],
  chooseKicker: "STEP 1 · 나의 시청 목록",
  chooseTitle: "어떤 이야기가 오래 남았나요?",
  chooseHint: "감정, 배경, 호기심 중 무엇을 기준으로 골라도 됩니다.",
  search: "작품 검색",
  selected: "개 선택",
  minimum: "작품을 3개 이상 골라주세요",
  ready: "Lens를 만들 수 있습니다",
  maximum: "최대 5개 — 구성을 바꾸려면 하나를 빼주세요",
  savedLens: "이 기기에 저장된 Lens",
  resume: "저장한 Lens 열기",
  generate: "나의 Korea Lens 보기",
  generatingHint: "공개된 편집 태그를 사용하며 같은 선택은 항상 같은 결과를 냅니다.",
  resultKicker: "나의 KOREA LENS",
  resultTitles: {
    "slow-coast": "천천히 걷는 해안 Lens",
    "table-neighborhood": "식탁과 동네 Lens",
    "tender-city": "다정한 도시 Lens",
    "memory-route": "기억을 걷는 Lens",
    "city-pulse": "도시의 박동 Lens",
    "between-scenes": "장면 사이의 Lens",
  },
  resultIntro: "선택한 작품들이 한국을 여행하는 하나의 공통 방식을 가리킵니다.",
  why: "이 결과가 나온 이유",
  theme: "겹치는 주제",
  mood: "겹치는 감정",
  pace: "어울리는 속도",
  city: "가장 강한 지역 신호",
  connection: "공통 신호를 만든 작품",
  recommendations: "다음으로 열어볼 세 가지",
  lens: "Korea Lens",
  cityGuide: "도시",
  trip: "Trip Edition",
  openLens: "이 Lens 열기",
  exploreCity: "이 도시 둘러보기",
  openTrip: "하루 일정 Edition 가져가기",
  tripOfferCopy: "정확한 환승, 한국어 주소 카드, 지도 QR, 상황별 대안이 담긴 서울 하루 일정으로 Lens를 이어가세요.",
  tripOfferMeta: ["모바일용 10쪽 PDF", "계정 없이 결제 후 즉시 다운로드", "다운로드 전 14일 환불"],
  tripOfferProof: "동선·운영 정보 확인일 2026년 9월 9일",
  tripPriceNote: "1회 결제",
  secondaryRecommendations: "무료로 더 둘러보고 싶다면",
  save: "나의 Lens 저장",
  saved: "이 기기에 저장됨",
  share: "결과 공유",
  shared: "링크 복사됨",
  reset: "다시 선택",
  localOnly: "저장은 브라우저 내부 저장소만 사용합니다. 공유 링크에는 선택한 작품의 slug만 포함됩니다.",
};

const COPY: Record<Locale, Copy> = {
  en: EN,
  ko: KO,
  ja: { ...EN, title: "視聴リストが選び続ける韓国を見つけよう。", intro: "3〜5作品を選ぶと、共通する編集タグからLens・都市・Trip Editionを提案します。", privateNote: "ログイン不要。保存結果はこのブラウザだけに残ります。", chooseTitle: "心に残った物語は？", search: "作品を検索", minimum: "3作品以上選んでください", ready: "Lensを作成できます", generate: "My Korea Lensを見る", openTrip: "1日版を手に入れる", tripOfferCopy: "正確な乗り換え、韓国語住所カード、地図QR、代替案を含むソウルの1日にLensをつなげます。", tripOfferMeta: ["モバイル対応10ページPDF", "アカウント不要・決済後すぐDL", "未ダウンロードなら14日以内返金"], tripOfferProof: "ルート・営業情報確認日 2026年9月9日", tripPriceNote: "買い切り", secondaryRecommendations: "無料で探索を続けるなら", save: "Lensを保存", saved: "この端末に保存済み", share: "結果を共有", shared: "リンクをコピーしました", reset: "選び直す" },
  zh: { ...EN, title: "找到你的片单反复选择的韩国。", intro: "选择3至5部作品，我们会比较编辑标签，并连接到一个Lens、一座城市和一个Trip Edition。", privateNote: "无需登录，保存结果只保留在此浏览器中。", chooseTitle: "哪些故事一直留在你心里？", search: "搜索作品", minimum: "请至少选择3部作品", ready: "可以生成Lens了", generate: "查看我的Korea Lens", openTrip: "获取一日行程版", tripOfferCopy: "用准确换乘、韩文地址卡、地图二维码和备用方案，把你的Lens变成可执行的首尔一日路线。", tripOfferMeta: ["10页手机适配PDF", "无需账户·付款后立即下载", "下载前14天退款"], tripOfferProof: "路线及运营信息核验于2026年9月9日", tripPriceNote: "一次性购买", secondaryRecommendations: "想先免费继续探索？", save: "保存我的Lens", saved: "已保存到此设备", share: "分享结果", shared: "链接已复制", reset: "重新选择" },
  es: { ...EN, title: "Descubre la Corea que tu lista sigue eligiendo.", intro: "Elige de 3 a 5 títulos. Comparamos sus etiquetas editoriales y los conectamos con un Lens, una ciudad y una Trip Edition.", privateNote: "Sin cuenta. El resultado guardado permanece en este navegador.", chooseTitle: "¿Qué historias se quedaron contigo?", search: "Buscar títulos", minimum: "Elige al menos 3 títulos", ready: "Tu Lens está listo", generate: "Ver mi Korea Lens", openTrip: "Llévate la edición de un día", tripOfferCopy: "Convierte tu Lens en un día caminable por Seúl con traslados exactos, direcciones en coreano, QR de mapas y planes alternativos.", tripOfferMeta: ["PDF móvil de 10 páginas", "Descarga inmediata · sin cuenta", "Reembolso de 14 días antes de descargar"], tripOfferProof: "Ruta y datos operativos revisados el 9 sep 2026", tripPriceNote: "pago único", secondaryRecommendations: "¿Prefieres seguir explorando gratis?", save: "Guardar mi Lens", saved: "Guardado en este dispositivo", share: "Compartir resultado", shared: "Enlace copiado", reset: "Elegir de nuevo" },
};

const THEME_LABELS: Record<KoreaLensTheme, { en: string; ko: string }> = {
  city: { en: "city life", ko: "도시 생활" }, coast: { en: "coastal life", ko: "해안의 삶" },
  community: { en: "community", ko: "공동체" }, craft: { en: "craft", ko: "기술과 장인성" },
  family: { en: "family", ko: "가족" }, food: { en: "food culture", ko: "음식 문화" },
  heritage: { en: "heritage", ko: "전통과 유산" }, music: { en: "music", ko: "음악" },
  nostalgia: { en: "memory", ko: "기억" }, romance: { en: "romance", ko: "로맨스" },
  society: { en: "social contrast", ko: "사회적 대비" }, work: { en: "work", ko: "노동" },
  youth: { en: "youth", ko: "청춘" },
};

const MOOD_LABELS: Record<KoreaLensMood, { en: string; ko: string }> = {
  curious: { en: "curious", ko: "호기심 어린" }, energetic: { en: "energetic", ko: "생동감 있는" },
  healing: { en: "restorative", ko: "회복되는" }, hopeful: { en: "hopeful", ko: "희망적인" },
  intense: { en: "intense", ko: "강렬한" }, nostalgic: { en: "nostalgic", ko: "그리운" },
  playful: { en: "playful", ko: "경쾌한" }, reflective: { en: "reflective", ko: "사색적인" },
  romantic: { en: "romantic", ko: "낭만적인" },
};

const PACE_LABELS: Record<KoreaLensPace, { en: string; ko: string }> = {
  slow: { en: "slow and spacious", ko: "느리고 여유롭게" },
  balanced: { en: "balanced", ko: "균형 있게" },
  energetic: { en: "energetic", ko: "활기차게" },
};

const REGION_LABELS: Record<KoreaLensRegion, { en: string; ko: string }> = {
  seoul: { en: "Seoul", ko: "서울" }, busan: { en: "Busan", ko: "부산" },
  jeju: { en: "Jeju", ko: "제주" }, incheon: { en: "Incheon", ko: "인천" },
  gyeonggi: { en: "Gyeonggi", ko: "경기" }, gangwon: { en: "Gangwon", ko: "강원" },
  jeolla: { en: "Jeolla", ko: "전라" }, gyeongsang: { en: "Gyeongsang", ko: "경상" },
};

const TRIP_EDITION = "Old Seoul on Screen";

function topValue<T extends string>(items: T[]): { value: T; count: number } {
  const counts = new Map<T, number>();
  items.forEach((item) => counts.set(item, (counts.get(item) ?? 0) + 1));
  return [...counts].reduce(
    (best, entry) => entry[1] > best.count ? { value: entry[0], count: entry[1] } : best,
    { value: items[0], count: 0 },
  );
}

function sendLensEvent(name: AnalyticsEventName, parameters: Record<string, string>) {
  emitAnalyticsEvent(name, parameters);
}

function subscribeToSavedLens(onStoreChange: () => void) {
  window.addEventListener(MY_LENS_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(MY_LENS_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function label<T extends string>(labels: Record<T, { en: string; ko: string }>, value: T, locale: Locale) {
  return labels[value][locale === "ko" ? "ko" : "en"];
}

export function MyLensClient({ locale, shows, initialShows }: { locale: Locale; shows: MyLensShow[]; initialShows: string[] }) {
  const copy = COPY[locale];
  const valid = useMemo(() => new Set(shows.map((show) => show.slug)), [shows]);
  const sharedSelection = Array.from(new Set(initialShows.filter((slug) => valid.has(slug)))).slice(0, 5);
  const [selected, setSelected] = useState<string[]>(sharedSelection);
  const [query, setQuery] = useState("");
  const [revealed, setRevealed] = useState(sharedSelection.length >= 3);
  const [shared, setShared] = useState(false);
  const started = useRef(sharedSelection.length > 0);
  const analyticsEnabled = useSyncExternalStore(subscribeToConsent, consentAccepted, () => false);
  const savedSnapshot = useSyncExternalStore(subscribeToSavedLens, myLensSnapshot, () => "");
  const saved = savedKoreaLens(savedSnapshot);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    if (!needle) return shows;
    return shows.filter((show) => `${show.title} ${show.koreanTitle} ${show.note.en} ${show.note.ko}`.toLocaleLowerCase().includes(needle));
  }, [query, shows]);

  const selectedProfiles = useMemo(
    () => selected.map((slug) => shows.find((show) => show.slug === slug)).filter(Boolean) as MyLensShow[],
    [selected, shows],
  );
  const heroProfiles = (selectedProfiles.length ? selectedProfiles : shows).slice(0, 3);

  const result = useMemo(() => {
    if (selectedProfiles.length < 3) return null;
    const themes = selectedProfiles.flatMap((show) => show.themes);
    const moods = selectedProfiles.flatMap((show) => show.moods);
    const regions = selectedProfiles.flatMap((show) => show.regions);
    const paces = selectedProfiles.map((show) => show.pace);
    const theme = topValue(themes);
    const mood = topValue(moods);
    const region = topValue(regions);
    const pace = topValue(paces);
    const themeCount = (value: KoreaLensTheme) => themes.filter((item) => item === value).length;
    const moodCount = (value: KoreaLensMood) => moods.filter((item) => item === value).length;

    let id: ResultId = "between-scenes";
    if (themeCount("food") >= 2) id = "table-neighborhood";
    else if (region.value === "jeju" || themeCount("coast") >= 2) id = "slow-coast";
    else if (moodCount("romantic") >= 2) id = "tender-city";
    else if (themeCount("nostalgia") + themeCount("heritage") >= 2) id = "memory-route";
    else if (pace.value === "energetic" || region.value === "seoul") id = "city-pulse";

    const lens = [...selectedProfiles].sort((a, b) => {
      const score = (show: MyLensShow) => Number(show.themes.includes(theme.value)) * 4 + Number(show.moods.includes(mood.value)) * 3 + Number(show.regions.includes(region.value)) * 2 + Number(show.pace === pace.value);
      return score(b) - score(a);
    })[0];

    const sharedSignals = [theme.count, mood.count, region.count, pace.count].filter((count) => count >= 2).length;
    return { id, theme: theme.value, mood: mood.value, region: region.value, pace: pace.value, lens, sharedSignals };
  }, [selectedProfiles]);

  const toggle = (slug: string) => {
    const active = selected.includes(slug);
    if (!active && selected.length >= 5) return;
    const next = active ? selected.filter((item) => item !== slug) : [...selected, slug];
    setSelected(next);
    if (!active && !started.current) {
      started.current = true;
      sendLensEvent(ANALYTICS_EVENTS.myKoreaLensStarted, { entry: "first_selection" });
    }
    sendLensEvent(active ? ANALYTICS_EVENTS.myKoreaLensTitleRemoved : ANALYTICS_EVENTS.myKoreaLensTitleSelected, { show_slug: slug, selected_count: String(next.length) });
    setRevealed(false);
    setShared(false);
  };

  const reveal = () => {
    if (!result) return;
    setRevealed(true);
    const url = `${window.location.pathname}?shows=${selected.join(",")}`;
    window.history.replaceState(null, "", url);
    sendLensEvent(ANALYTICS_EVENTS.myKoreaLensGenerated, { result_id: result.id, primary_region: result.region, selected_count: String(selected.length) });
    window.requestAnimationFrame(() => document.getElementById("my-lens-result")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const save = () => {
    if (!result) return;
    saveKoreaLens({ version: 1, selected, resultId: result.id, savedAt: new Date().toISOString() });
    sendLensEvent(ANALYTICS_EVENTS.myKoreaLensSaved, { result_id: result.id, selected_count: String(selected.length) });
  };

  const share = async () => {
    if (!result) return;
    const url = `${window.location.origin}${l(locale, "/planner")}?shows=${selected.join(",")}`;
    try {
      if (navigator.share) await navigator.share({ title: copy.resultTitles[result.id], text: copy.resultIntro, url });
      else await navigator.clipboard.writeText(url);
      setShared(true);
      sendLensEvent(ANALYTICS_EVENTS.myKoreaLensShared, { result_id: result.id, selected_count: String(selected.length) });
    } catch {
      // Closing the native share sheet is a user choice, not an error state.
    }
  };

  const resume = () => {
    if (!saved) return;
    const next = Array.from(new Set(saved.selected.filter((slug) => valid.has(slug)))).slice(0, 5);
    setSelected(next);
    setRevealed(next.length >= 3);
    setShared(false);
    started.current = true;
    sendLensEvent(ANALYTICS_EVENTS.myKoreaLensResumed, { selected_count: String(next.length), result_id: saved.resultId });
  };

  useEffect(() => {
    if (!analyticsEnabled) return;
    const timer = window.setTimeout(() => {
      sendLensEvent(ANALYTICS_EVENTS.myKoreaLensViewed, { locale, entry: sharedSelection.length >= 3 ? "shared_result" : "direct" });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [analyticsEnabled, locale, sharedSelection.length]);

  const currentSaved = Boolean(result && saved?.resultId === result.id && saved.selected.join(",") === selected.join(","));
  const stateLabel = selected.length >= 5 ? copy.maximum : selected.length >= 3 ? copy.ready : copy.minimum;

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.kicker}>{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className={styles.intro}>{copy.intro}</p>
          <p className={styles.privateNote}><Icon name="lock" size={16} />{copy.privateNote}</p>
        </div>
        <div className={styles.heroJournal} aria-hidden="true">
          <div className={styles.journalBack} />
          <div className={styles.journalTrace}><span>WATCHED</span><strong>FEELING</strong><small>PLACE</small></div>
          {heroProfiles.map((show, index) => (
            <div className={`${styles.heroPhotoCard} ${styles[`heroPhoto${index + 1}`]}`} key={show.slug}>
              <SourcedImage slug={show.imageSlug} alt="" ratio="aspect-[4/3]" sizes="260px" captionLink={false} unoptimized />
              <strong>{show.title}</strong>
            </div>
          ))}
          <div className={styles.heroMemo}>
            <span>{selected.length ? `${selected.length}/5 ${copy.selected}` : "3–5 TITLES"}</span>
            <strong>{copy.howTitle}</strong>
            <small>{copy.steps.join(" → ")}</small>
          </div>
          <div className={styles.heroSeal}><span>K-SPOT</span><strong>LENS</strong><small>FIELD NOTE</small></div>
        </div>
      </section>

      <section className={styles.how} aria-labelledby="my-lens-how">
        <div><p className={styles.kicker}>{copy.howKicker}</p><h2 id="my-lens-how">{copy.howTitle}</h2></div>
        <ol>{copy.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}</ol>
      </section>

      <section className={styles.builder} aria-labelledby="my-lens-choose">
        <div className={styles.sectionHead}>
          <div><p className={styles.kicker}>{copy.chooseKicker}</p><h2 id="my-lens-choose">{copy.chooseTitle}</h2><p>{copy.chooseHint}</p></div>
          <div className={styles.counter} aria-live="polite"><strong>{selected.length}<span>/5</span></strong><small>{stateLabel}</small></div>
        </div>

        {saved && !currentSaved ? <div className={styles.savedResume}><div><Icon name="heart" size={19} /><span><strong>{copy.savedLens}</strong><small>{saved.selected.length} {copy.selected}</small></span></div><button type="button" onClick={resume}>{copy.resume}<Icon name="arrow" size={15} /></button></div> : null}

        <label className={styles.search}><Icon name="search" size={19} /><span className="sr-only">{copy.search}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.search} /></label>

        <div className={styles.showGrid}>
          {filtered.map((show) => {
            const active = selected.includes(show.slug);
            return <button className={`${styles.showCard} ${active ? styles.showCardActive : ""}`} key={show.slug} type="button" aria-pressed={active} onClick={() => toggle(show.slug)}>
              <div className={styles.showMedia}><SourcedImage slug={show.imageSlug} alt="" ratio="aspect-[4/3]" sizes="(min-width: 980px) 28vw, (min-width: 720px) 45vw, 112px" captionLink={false} fallbackTitle={show.title} unoptimized /><span className={styles.check}><Icon name={active ? "check" : "sparkle"} size={15} /></span></div>
              <div className={styles.showBody}><span>{show.years}</span><h3>{show.title}</h3>{show.koreanTitle !== show.title ? <small>{show.koreanTitle}</small> : null}<p>{locale === "ko" ? show.note.ko : show.note.en}</p><div className={styles.tags}>{show.themes.slice(0, 2).map((theme) => <em key={theme}>{label(THEME_LABELS, theme, locale)}</em>)}</div></div>
            </button>;
          })}
        </div>

        <div className={styles.generateRow}>
          <div><strong>{selected.length}/5 {copy.selected}</strong><span>{copy.generatingHint}</span></div>
          <button type="button" disabled={!result} onClick={reveal}>{copy.generate}<Icon name="arrow" size={17} /></button>
        </div>
      </section>

      {revealed && result ? <section id="my-lens-result" className={styles.result} aria-live="polite">
        <div className={styles.resultHero}>
          <div className={styles.resultCopy}><p className={styles.resultKicker}>{copy.resultKicker}</p><h2>{copy.resultTitles[result.id]}</h2><p>{copy.resultIntro}</p></div>
          <div className={styles.resultCollage} aria-hidden="true">
            <div className={styles.resultTrace}><span>{label(THEME_LABELS, result.theme, locale)}</span><strong>{label(REGION_LABELS, result.region, locale)}</strong><small>{label(PACE_LABELS, result.pace, locale)}</small></div>
            {selectedProfiles.slice(0, 3).map((show, index) => (
              <div className={`${styles.resultPhoto} ${styles[`resultPhoto${index + 1}`]}`} key={show.slug}>
                <SourcedImage slug={show.imageSlug} alt="" ratio="aspect-[4/3]" sizes="180px" captionLink={false} unoptimized />
              </div>
            ))}
            <span className={styles.stamp}>{result.sharedSignals}<small>SIGNALS</small></span>
          </div>
        </div>

        <div className={styles.resultBody}>
          <div className={styles.whyPanel}>
            <p className={styles.kicker}>{copy.why}</p>
            <dl>
              <div><dt>{copy.theme}</dt><dd>{label(THEME_LABELS, result.theme, locale)}</dd></div>
              <div><dt>{copy.mood}</dt><dd>{label(MOOD_LABELS, result.mood, locale)}</dd></div>
              <div><dt>{copy.pace}</dt><dd>{label(PACE_LABELS, result.pace, locale)}</dd></div>
              <div><dt>{copy.city}</dt><dd>{label(REGION_LABELS, result.region, locale)}</dd></div>
            </dl>
            <p className={styles.connection}><strong>{copy.connection}</strong>{selectedProfiles.map((show) => show.title).join(" · ")}</p>
          </div>

          <div className={styles.actions}>
            <button type="button" className={currentSaved ? styles.savedButton : ""} onClick={save}><Icon name="heart" size={18} className={currentSaved ? "fill-current" : ""} />{currentSaved ? copy.saved : copy.save}</button>
            <button type="button" onClick={share}><Icon name="copy" size={17} />{shared ? copy.shared : copy.share}</button>
            <button type="button" onClick={() => { setSelected([]); setRevealed(false); started.current = false; sendLensEvent(ANALYTICS_EVENTS.myKoreaLensReset, { previous_count: String(selected.length) }); window.history.replaceState(null, "", window.location.pathname); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{copy.reset}</button>
            <small>{copy.localOnly}</small>
          </div>
        </div>

        <div className={styles.recommendations}>
          <h3>{copy.recommendations}</h3>
          <article className={styles.tripOffer}>
            <div className={styles.tripOfferCopy}>
              <span>{copy.trip} · VERIFIED FIELD EDITION</span>
              <h4>{TRIP_EDITION}</h4>
              <p>{copy.tripOfferCopy}</p>
              <ul>{copy.tripOfferMeta.map((item) => <li key={item}><Icon name="check" size={14} />{item}</li>)}</ul>
            </div>
            <div className={styles.tripOfferAction}>
              <strong>$4.90</strong>
              <small>{copy.tripPriceNote}</small>
              <Link href={l(locale, "/editions/old-seoul-on-screen")} onClick={() => sendLensEvent(ANALYTICS_EVENTS.myKoreaLensRecommendationOpened, { destination: "trip_edition", result_id: result.id, source: "primary_result_cta" })}>{copy.openTrip}<Icon name="arrow" size={16} /></Link>
              <p><Icon name="stamp" size={14} />{copy.tripOfferProof}</p>
            </div>
          </article>
          <h4 className={styles.secondaryHeading}>{copy.secondaryRecommendations}</h4>
          <div className={styles.recommendationGrid}>
            <article><span>{copy.lens}</span><h4>{result.lens.title}</h4><p>{locale === "ko" ? result.lens.note.ko : result.lens.note.en}</p><Link href={l(locale, `/shows/${result.lens.slug}`)} onClick={() => sendLensEvent(ANALYTICS_EVENTS.myKoreaLensRecommendationOpened, { destination: "korea_lens", result_id: result.id })}>{copy.openLens}<Icon name="arrow" size={15} /></Link></article>
            <article><span>{copy.cityGuide}</span><h4>{label(REGION_LABELS, result.region, locale)}</h4><p>{label(THEME_LABELS, result.theme, locale)} · {label(MOOD_LABELS, result.mood, locale)}</p><Link href={l(locale, `/spots?region=${result.region}`)} onClick={() => sendLensEvent(ANALYTICS_EVENTS.myKoreaLensRecommendationOpened, { destination: "city", result_id: result.id })}>{copy.exploreCity}<Icon name="arrow" size={15} /></Link></article>
          </div>
        </div>
      </section> : null}
    </main>
  );
}
