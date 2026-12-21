"use client";
import { taiwanCopy } from "@/i18n/traditional";

import Link from "next/link";
import { matchingVisitHref } from "@/lib/lens-links";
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
import { matchesOldSeoulEdition, type EditionPreference } from "@/lib/edition-match";
import { EDITION_DISCOVERY } from "@/data/edition-discovery";
import { oldSeoulEdition } from "@/data/old-seoul-edition";
import styles from "./MyLens.module.css";

export interface MyLensShow extends KoreaLensProfile {
  title: string;
  koreanTitle: string;
  localizedNote: string;
  imageKey: string;
  years: string;
  visits: { id: string; regions: string[] }[];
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
  intro: "Pick three to five titles. We compare their editorial tags, show the overlap, and find a place to start. Paid editions appear only when they fit your result and available time.",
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
  intro: "작품 3~5개를 고르면 편집 태그의 공통점을 찾아 여행의 출발점을 제안합니다. 유료 Edition은 결과와 시간 조건에 맞을 때만 추천합니다.",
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
  ja: {
    kicker: "MY KOREA LENS", title: "視聴リストが選び続ける韓国を見つけよう。",
    intro: "3〜5作品を選ぶと、共通する編集タグから旅の出発点を提案します。有料版は結果と時間に合う場合だけ表示します。",
    privateNote: "ログイン不要。保存結果はこのブラウザだけに残ります。",
    howKicker: "使い方", howTitle: "性格診断ではなく、好みの地図です。",
    steps: ["3〜5作品を選ぶ", "重なる要素を見る", "次に開く旅を選ぶ"],
    chooseKicker: "STEP 1 · 視聴リスト", chooseTitle: "心に残った物語は？",
    chooseHint: "感情、舞台、好奇心。どの理由で選んでも構いません。", search: "作品を検索",
    selected: "本選択", minimum: "3作品以上選んでください", ready: "Lensを作成できます",
    maximum: "最大5作品です。組み合わせを変えるには1本外してください。",
    savedLens: "この端末に保存したLens", resume: "保存したLensを開く", generate: "My Korea Lensを見る",
    generatingHint: "表示中の編集タグを使うため、同じ選択には同じ結果が出ます。",
    resultKicker: "YOUR KOREA LENS",
    resultTitles: { "slow-coast": "ゆっくり巡る海岸Lens", "table-neighborhood": "食卓と街のLens", "tender-city": "やさしい都市Lens", "memory-route": "記憶を歩くLens", "city-pulse": "都市の鼓動Lens", "between-scenes": "場面のあいだLens" },
    resultIntro: "選んだ作品が、韓国を旅する共通の方向を示しています。",
    why: "この結果になった理由", theme: "共通テーマ", mood: "共通する気分", pace: "合うペース", city: "最も強い地域", connection: "重なりをつくった作品",
    recommendations: "次に役立つ3つの選択", lens: "Korea Lens", cityGuide: "都市", trip: "Trip Edition",
    openLens: "このLensを開く", exploreCity: "この都市を見る", openTrip: "1日版を手に入れる",
    tripOfferCopy: "正確な乗り換え、韓国語住所カード、地図QR、代替案を含む歩けるソウルの1日にLensをつなげます。",
    tripOfferMeta: ["モバイル対応10ページPDF", "アカウント不要・決済後すぐダウンロード", "未ダウンロードなら14日以内返金"],
    tripOfferProof: "ルート・営業情報確認日 2026年9月9日", tripPriceNote: "買い切り", secondaryRecommendations: "無料で探索を続けるなら",
    save: "My Lensを保存", saved: "この端末に保存済み", share: "結果を共有", shared: "リンクをコピーしました", reset: "選び直す",
    localOnly: "保存にはブラウザ内の領域だけを使います。共有リンクには選んだ作品のslugだけが含まれます。",
  },
  zh: {
    kicker: "MY KOREA LENS", title: "找到你的片单反复选择的韩国。",
    intro: "选择3至5部作品，我们会比较编辑标签并推荐旅行起点。付费版本仅在符合结果和时间条件时显示。",
    privateNote: "无需登录，保存结果只保留在此浏览器中。",
    howKicker: "使用方法", howTitle: "这是一张偏好地图，不是性格测试。",
    steps: ["选择3至5部作品", "查看重合线索", "选择下一步"],
    chooseKicker: "STEP 1 · 我的片单", chooseTitle: "哪些故事一直留在你心里？",
    chooseHint: "可以按感受、场景或好奇心选择，没有错误组合。", search: "搜索作品",
    selected: "部已选", minimum: "请至少选择3部作品", ready: "可以生成Lens了", maximum: "最多5部；若要更换组合，请先移除一部。",
    savedLens: "已保存在此设备的Lens", resume: "打开已保存的Lens", generate: "查看我的Korea Lens",
    generatingHint: "我们使用页面可见的编辑标签，相同选择会得到相同结果。",
    resultKicker: "YOUR KOREA LENS",
    resultTitles: { "slow-coast": "慢行海岸Lens", "table-neighborhood": "餐桌与街区Lens", "tender-city": "温柔城市Lens", "memory-route": "记忆路线Lens", "city-pulse": "城市脉搏Lens", "between-scenes": "场景之间Lens" },
    resultIntro: "你选择的作品指向一种共同的韩国旅行方式。",
    why: "得到此结果的原因", theme: "共同主题", mood: "共同感受", pace: "适合的节奏", city: "最强地区线索", connection: "产生共同线索的作品",
    recommendations: "接下来可用的三个选择", lens: "Korea Lens", cityGuide: "城市", trip: "Trip Edition",
    openLens: "打开此Lens", exploreCity: "探索这座城市", openTrip: "获取一日行程版",
    tripOfferCopy: "用准确换乘、韩文地址卡、地图二维码和备用方案，把你的Lens变成可执行的首尔一日路线。",
    tripOfferMeta: ["10页手机适配PDF", "无需账户·付款后立即下载", "下载前14天退款"],
    tripOfferProof: "路线及运营信息核验于2026年9月9日", tripPriceNote: "一次性购买", secondaryRecommendations: "想先免费继续探索？",
    save: "保存我的Lens", saved: "已保存到此设备", share: "分享结果", shared: "链接已复制", reset: "重新选择",
    localOnly: "仅使用浏览器本地存储。分享链接只包含所选作品的slug。",
  }, "zh-hant": taiwanCopy({
    kicker: "MY KOREA LENS", title: "找到你的片单反复选择的韩国。",
    intro: "选择3至5部作品，我们会比较编辑标签并推荐旅行起点。付费版本仅在符合结果和时间条件时显示。",
    privateNote: "无需登录，保存结果只保留在此浏览器中。",
    howKicker: "使用方法", howTitle: "这是一张偏好地图，不是性格测试。",
    steps: ["选择3至5部作品", "查看重合线索", "选择下一步"],
    chooseKicker: "STEP 1 · 我的片单", chooseTitle: "哪些故事一直留在你心里？",
    chooseHint: "可以按感受、场景或好奇心选择，没有错误组合。", search: "搜索作品",
    selected: "部已选", minimum: "请至少选择3部作品", ready: "可以生成Lens了", maximum: "最多5部；若要更换组合，请先移除一部。",
    savedLens: "已保存在此设备的Lens", resume: "打开已保存的Lens", generate: "查看我的Korea Lens",
    generatingHint: "我们使用页面可见的编辑标签，相同选择会得到相同结果。",
    resultKicker: "YOUR KOREA LENS",
    resultTitles: { "slow-coast": "慢行海岸Lens", "table-neighborhood": "餐桌与街区Lens", "tender-city": "温柔城市Lens", "memory-route": "记忆路线Lens", "city-pulse": "城市脉搏Lens", "between-scenes": "场景之间Lens" },
    resultIntro: "你选择的作品指向一种共同的韩国旅行方式。",
    why: "得到此结果的原因", theme: "共同主题", mood: "共同感受", pace: "适合的节奏", city: "最强地区线索", connection: "产生共同线索的作品",
    recommendations: "接下来可用的三个选择", lens: "Korea Lens", cityGuide: "城市", trip: "Trip Edition",
    openLens: "打开此Lens", exploreCity: "探索这座城市", openTrip: "获取一日行程版",
    tripOfferCopy: "用准确换乘、韩文地址卡、地图二维码和备用方案，把你的Lens变成可执行的首尔一日路线。",
    tripOfferMeta: ["10页手机适配PDF", "无需账户·付款后立即下载", "下载前14天退款"],
    tripOfferProof: "路线及运营信息核验于2026年9月9日", tripPriceNote: "一次性购买", secondaryRecommendations: "想先免费继续探索？",
    save: "保存我的Lens", saved: "已保存到此设备", share: "分享结果", shared: "链接已复制", reset: "重新选择",
    localOnly: "仅使用浏览器本地存储。分享链接只包含所选作品的slug。",
  }),
  es: {
    kicker: "MY KOREA LENS", title: "Descubre la Corea que tu lista sigue eligiendo.",
    intro: "Elige de 3 a 5 títulos. Comparamos sus etiquetas editoriales y proponemos un punto de partida. Las ediciones de pago aparecen solo si encajan con tu resultado y tiempo.",
    privateNote: "Sin cuenta. El resultado guardado permanece en este navegador.",
    howKicker: "CÓMO FUNCIONA", howTitle: "Un mapa de gustos, no un test de personalidad.",
    steps: ["Elige 3–5 títulos", "Mira las señales comunes", "Elige qué abrir después"],
    chooseKicker: "PASO 1 · TU LISTA", chooseTitle: "¿Qué historias se quedaron contigo?",
    chooseHint: "Elige por emoción, escenario o curiosidad. No hay una combinación incorrecta.", search: "Buscar títulos",
    selected: "seleccionados", minimum: "Elige al menos 3 títulos", ready: "Tu Lens está listo", maximum: "Máximo 5; quita uno para cambiar la mezcla.",
    savedLens: "Lens guardado en este dispositivo", resume: "Abrir el Lens guardado", generate: "Ver mi Korea Lens",
    generatingHint: "Usamos etiquetas editoriales visibles. La misma selección siempre devuelve el mismo resultado.",
    resultKicker: "YOUR KOREA LENS",
    resultTitles: { "slow-coast": "Lens de costa tranquila", "table-neighborhood": "Lens de mesa y barrio", "tender-city": "Lens de ciudad cercana", "memory-route": "Lens de la ruta de la memoria", "city-pulse": "Lens del pulso urbano", "between-scenes": "Lens entre escenas" },
    resultIntro: "Tus títulos señalan una manera común de recorrer Corea.",
    why: "Por qué obtuviste este resultado", theme: "Tema común", mood: "Sensación común", pace: "Ritmo natural", city: "Señal regional más fuerte", connection: "La coincidencia viene de",
    recommendations: "Continúa con tres opciones útiles", lens: "Korea Lens", cityGuide: "Ciudad", trip: "Trip Edition",
    openLens: "Abrir este Lens", exploreCity: "Explorar esta ciudad", openTrip: "Llévate la edición de un día",
    tripOfferCopy: "Convierte tu Lens en un día caminable por Seúl con traslados exactos, direcciones en coreano, QR de mapas y planes alternativos.",
    tripOfferMeta: ["PDF móvil de 10 páginas", "Descarga inmediata · sin cuenta", "Reembolso de 14 días antes de descargar"],
    tripOfferProof: "Ruta y datos operativos revisados el 9 sep 2026", tripPriceNote: "pago único", secondaryRecommendations: "¿Prefieres seguir explorando gratis?",
    save: "Guardar mi Lens", saved: "Guardado en este dispositivo", share: "Compartir resultado", shared: "Enlace copiado", reset: "Elegir de nuevo",
    localOnly: "El guardado usa solo el almacenamiento local del navegador. El enlace compartido incluye únicamente los slugs elegidos.",
  },
};

type LocalizedLabel = Record<Locale, string>;

const THEME_LABELS: Record<KoreaLensTheme, LocalizedLabel> = {
  city: { en: "city life", ko: "도시 생활", ja: "都市の暮らし", zh: "城市生活", "zh-hant": taiwanCopy("城市生活"), es: "vida urbana" },
  coast: { en: "coastal life", ko: "해안의 삶", ja: "海辺の暮らし", zh: "海岸生活", "zh-hant": taiwanCopy("海岸生活"), es: "vida costera" },
  community: { en: "community", ko: "공동체", ja: "コミュニティ", zh: "社区", "zh-hant": taiwanCopy("社区"), es: "comunidad" },
  craft: { en: "craft", ko: "기술과 장인성", ja: "技と職人性", zh: "技艺与匠心", "zh-hant": taiwanCopy("技艺与匠心"), es: "oficio y artesanía" },
  family: { en: "family", ko: "가족", ja: "家族", zh: "家庭", "zh-hant": taiwanCopy("家庭"), es: "familia" },
  food: { en: "food culture", ko: "음식 문화", ja: "食文化", zh: "饮食文化", "zh-hant": taiwanCopy("饮食文化"), es: "cultura gastronómica" },
  heritage: { en: "heritage", ko: "전통과 유산", ja: "伝統と遺産", zh: "传统与遗产", "zh-hant": taiwanCopy("传统与遗产"), es: "patrimonio" },
  music: { en: "music", ko: "음악", ja: "音楽", zh: "音乐", "zh-hant": taiwanCopy("音乐"), es: "música" },
  nostalgia: { en: "memory", ko: "기억", ja: "記憶", zh: "记忆", "zh-hant": taiwanCopy("记忆"), es: "memoria" },
  romance: { en: "romance", ko: "로맨스", ja: "ロマンス", zh: "浪漫", "zh-hant": taiwanCopy("浪漫"), es: "romance" },
  society: { en: "social contrast", ko: "사회적 대비", ja: "社会の対比", zh: "社会对照", "zh-hant": taiwanCopy("社会对照"), es: "contraste social" },
  work: { en: "work", ko: "노동", ja: "仕事と労働", zh: "劳动", "zh-hant": taiwanCopy("劳动"), es: "trabajo" },
  youth: { en: "youth", ko: "청춘", ja: "青春", zh: "青春", "zh-hant": taiwanCopy("青春"), es: "juventud" },
};

const MOOD_LABELS: Record<KoreaLensMood, LocalizedLabel> = {
  curious: { en: "curious", ko: "호기심 어린", ja: "好奇心のある", zh: "好奇", "zh-hant": taiwanCopy("好奇"), es: "curioso" },
  energetic: { en: "energetic", ko: "생동감 있는", ja: "活気のある", zh: "充满活力", "zh-hant": taiwanCopy("充满活力"), es: "enérgico" },
  healing: { en: "restorative", ko: "회복되는", ja: "心がほどける", zh: "治愈", "zh-hant": taiwanCopy("治愈"), es: "reparador" },
  hopeful: { en: "hopeful", ko: "희망적인", ja: "希望のある", zh: "充满希望", "zh-hant": taiwanCopy("充满希望"), es: "esperanzador" },
  intense: { en: "intense", ko: "강렬한", ja: "強烈な", zh: "强烈", "zh-hant": taiwanCopy("强烈"), es: "intenso" },
  nostalgic: { en: "nostalgic", ko: "그리운", ja: "懐かしい", zh: "怀旧", "zh-hant": taiwanCopy("怀旧"), es: "nostálgico" },
  playful: { en: "playful", ko: "경쾌한", ja: "軽やかな", zh: "轻快", "zh-hant": taiwanCopy("轻快"), es: "juguetón" },
  reflective: { en: "reflective", ko: "사색적인", ja: "思索的な", zh: "沉思", "zh-hant": taiwanCopy("沉思"), es: "reflexivo" },
  romantic: { en: "romantic", ko: "낭만적인", ja: "ロマンチック", zh: "浪漫", "zh-hant": taiwanCopy("浪漫"), es: "romántico" },
};

const PACE_LABELS: Record<KoreaLensPace, LocalizedLabel> = {
  slow: { en: "slow and spacious", ko: "느리고 여유롭게", ja: "ゆっくり余裕をもって", zh: "缓慢而从容", "zh-hant": taiwanCopy("缓慢而从容"), es: "lento y con calma" },
  balanced: { en: "balanced", ko: "균형 있게", ja: "バランスよく", zh: "均衡", "zh-hant": taiwanCopy("均衡"), es: "equilibrado" },
  energetic: { en: "energetic", ko: "활기차게", ja: "活動的に", zh: "充满活力", "zh-hant": taiwanCopy("充满活力"), es: "enérgico" },
};

const REGION_LABELS: Record<KoreaLensRegion, LocalizedLabel> = {
  seoul: { en: "Seoul", ko: "서울", ja: "ソウル", zh: "首尔", "zh-hant": taiwanCopy("首尔"), es: "Seúl" },
  busan: { en: "Busan", ko: "부산", ja: "釜山", zh: "釜山", "zh-hant": taiwanCopy("釜山"), es: "Busan" },
  jeju: { en: "Jeju", ko: "제주", ja: "済州", zh: "济州", "zh-hant": taiwanCopy("济州"), es: "Jeju" },
  incheon: { en: "Incheon", ko: "인천", ja: "仁川", zh: "仁川", "zh-hant": taiwanCopy("仁川"), es: "Incheon" },
  gyeonggi: { en: "Gyeonggi", ko: "경기", ja: "京畿", zh: "京畿", "zh-hant": taiwanCopy("京畿"), es: "Gyeonggi" },
  gangwon: { en: "Gangwon", ko: "강원", ja: "江原", zh: "江原", "zh-hant": taiwanCopy("江原"), es: "Gangwon" },
  chungcheong: { en: "Chungcheong", ko: "충청", ja: "忠清", zh: "忠清", "zh-hant": taiwanCopy("忠清"), es: "Chungcheong" },
  jeolla: { en: "Jeolla", ko: "전라", ja: "全羅", zh: "全罗", "zh-hant": taiwanCopy("全罗"), es: "Jeolla" },
  gyeongsang: { en: "Gyeongsang", ko: "경상", ja: "慶尚", zh: "庆尚", "zh-hant": taiwanCopy("庆尚"), es: "Gyeongsang" },
};

const TRIP_EDITION = oldSeoulEdition.product.shortName;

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

function label<T extends string>(labels: Record<T, LocalizedLabel>, value: T, locale: Locale) {
  return labels[value][locale];
}

export function MyLensClient({ locale, shows, initialShows, initialTime = "open" }: { locale: Locale; shows: MyLensShow[]; initialShows: string[]; initialTime?: EditionPreference }) {
  const copy = COPY[locale];
  const discovery = EDITION_DISCOVERY[locale];
  const [time, setTime] = useState<EditionPreference>(initialTime);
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
    return shows.filter((show) => `${show.title} ${show.koreanTitle} ${show.localizedNote}`.toLocaleLowerCase().includes(needle));
  }, [query, shows]);

  const selectedProfiles = useMemo(
    () => selected.map((slug) => shows.find((show) => show.slug === slug)).filter(Boolean) as MyLensShow[],
    [selected, shows],
  );
  const heroProfiles = (selectedProfiles.length ? selectedProfiles : shows).slice(0, 3);

  const result = useMemo(() => {
    if (selectedProfiles.length < 3) return null;
    const ordered = [...selectedProfiles].sort((a, b) => a.slug.localeCompare(b.slug));
    const themes = ordered.flatMap((show) => show.themes);
    const moods = ordered.flatMap((show) => show.moods);
    const regions = ordered.flatMap((show) => show.regions);
    const paces = ordered.map((show) => show.pace);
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

    const lens = ordered.filter((show) => show.regions.includes(region.value)).sort((a, b) => {
      const score = (show: MyLensShow) => Number(show.themes.includes(theme.value)) * 4 + Number(show.moods.includes(mood.value)) * 3 + Number(show.regions.includes(region.value)) * 2 + Number(show.pace === pace.value);
      return score(b) - score(a);
    })[0];

    const sharedSignals = [theme.count, mood.count, region.count, pace.count].filter((count) => count >= 2).length;
    return { id, theme: theme.value, mood: mood.value, region: region.value, pace: pace.value, lens, sharedSignals };
  }, [selectedProfiles]);

  const editionMatches = Boolean(result && matchesOldSeoulEdition({ ...result, time }));
  const resultPhotos = selectedProfiles.filter((show, index, list) => list.findIndex((item) => item.imageKey === show.imageKey) === index).slice(0, 3);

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
    const url = `${window.location.pathname}?shows=${selected.join(",")}&time=${time}`;
    window.history.replaceState(null, "", url);
    sendLensEvent(ANALYTICS_EVENTS.myKoreaLensGenerated, { result_id: result.id, primary_region: result.region, selected_count: String(selected.length) });
    window.requestAnimationFrame(() => {
      const resultElement = document.getElementById("my-lens-result");
      resultElement?.focus({ preventScroll: true });
      resultElement?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    });
  };

  const save = () => {
    if (!result) return;
    saveKoreaLens({ version: 1, selected, resultId: result.id, time, savedAt: new Date().toISOString() });
    sendLensEvent(ANALYTICS_EVENTS.myKoreaLensSaved, { result_id: result.id, selected_count: String(selected.length) });
  };

  const share = async () => {
    if (!result) return;
    const url = `${window.location.origin}${l(locale, "/planner")}?shows=${selected.join(",")}&time=${time}`;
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
    setTime(saved.time === "short" || saved.time === "full-day" ? saved.time : "open");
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

  const currentSaved = Boolean(result && saved?.resultId === result.id && saved.selected.join(",") === selected.join(",") && (saved.time ?? "open") === time);
  const stateLabel = selected.length >= 5 ? copy.maximum : selected.length >= 3 ? copy.ready : copy.minimum;

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.kicker}>{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className={styles.intro}>{copy.intro}</p>
          <p className={styles.privateNote}><Icon name="lock" size={16} />{copy.privateNote}</p>
        </div>
        <div className={styles.heroJournal} aria-hidden="true">
          <div className={styles.journalBack} />
          <div className={styles.journalTrace}><span>{copy.steps[0]}</span><strong>{copy.steps[1]}</strong><small>{copy.steps[2]}</small></div>
          {heroProfiles.map((show, index) => (
            <div className={`${styles.heroPhotoCard} ${styles[`heroPhoto${index + 1}`]}`} key={show.slug}>
              <SourcedImage slug={show.imageSlug} alt="" ratio="aspect-[4/3]" sizes="260px" captionLink={false} unoptimized />
              <strong>{show.title}</strong>
            </div>
          ))}
          <div className={styles.heroMemo}>
            <span>{selected.length ? `${selected.length}/5 ${copy.selected}` : copy.steps[0]}</span>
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
              <div className={styles.showBody}><span>{show.years}</span><h3>{show.title}</h3>{show.koreanTitle !== show.title ? <small>{show.koreanTitle}</small> : null}<p>{show.localizedNote}</p><div className={styles.tags}>{show.themes.slice(0, 2).map((theme) => <em key={theme}>{label(THEME_LABELS, theme, locale)}</em>)}</div></div>
            </button>;
          })}
        </div>

        <div className={styles.generateRow}>
          <div><strong>{selected.length}/5 {copy.selected}</strong><span>{copy.generatingHint}</span></div>
          <button type="button" disabled={!result} onClick={reveal}>{copy.generate}<Icon name="arrow" size={17} /></button>
        </div>
      </section>

      {revealed && result ? <section id="my-lens-result" className={styles.result} tabIndex={-1} aria-labelledby="my-lens-result-title">
        <div className={styles.resultHero}>
          <div className={styles.resultCopy}><p className={styles.resultKicker}>{copy.resultKicker}</p><h2 id="my-lens-result-title">{copy.resultTitles[result.id]}</h2><p>{copy.resultIntro}</p></div>
          <div className={styles.resultCollage} aria-hidden="true">
            <div className={styles.resultTrace}><span>{label(THEME_LABELS, result.theme, locale)}</span><strong>{label(REGION_LABELS, result.region, locale)}</strong><small>{label(PACE_LABELS, result.pace, locale)}</small></div>
            {resultPhotos.map((show, index) => (
              <div className={`${styles.resultPhoto} ${styles[`resultPhoto${index + 1}`]}`} key={show.slug}>
                <SourcedImage slug={show.imageSlug} alt="" ratio="aspect-[4/3]" sizes="180px" captionLink={false} unoptimized />
              </div>
            ))}
            <span className={styles.stamp}>{label(REGION_LABELS, result.region, locale)}<small>KOREA LENS</small></span>
          </div>
        </div>

        <div className={styles.recommendations}>
          <h3>{discovery.next}</h3>
          <label className={styles.timePreference}>{discovery.time}
            <select value={time} onChange={(event) => {
              const next = event.target.value as EditionPreference;
              setTime(next);
              const url = new URL(window.location.href);
              url.searchParams.set("time", next);
              window.history.replaceState(null, "", url);
            }}>
              <option value="open">{discovery.open}</option>
              <option value="short">{discovery.short}</option>
              <option value="full-day">{discovery.full}</option>
            </select>
          </label>
          {editionMatches ? <article className={styles.tripOffer} data-edition-match="matched">
            <div className={styles.tripOfferCopy}>
              <span>{copy.trip} · {discovery.format}</span>
              <h4>{TRIP_EDITION}</h4>
              <p>{copy.tripOfferCopy}</p><p>{discovery.fit}</p>
              <ul>{copy.tripOfferMeta.map((item) => <li key={item}><Icon name="check" size={14} />{item}</li>)}</ul>
            </div>
            <div className={styles.tripOfferAction}>
              <strong>{oldSeoulEdition.product.price}</strong>
              <small>{copy.tripPriceNote}</small>
              <Link href={l(locale, "/editions/old-seoul-on-screen")} onClick={() => sendLensEvent(ANALYTICS_EVENTS.myKoreaLensRecommendationOpened, { destination: "trip_edition", result_id: result.id, source: "primary_result_cta", primary_region: result.region, time_preference: time })}>{discovery.browse}<Icon name="arrow" size={16} /></Link>
              <p><Icon name="stamp" size={14} />{copy.tripOfferProof}</p>
            </div>
          </article> : <p className={styles.matchNote} data-edition-match="none">{discovery.noMatch}</p>}
          <h4 className={styles.secondaryHeading}>{editionMatches ? copy.secondaryRecommendations : discovery.free}</h4>
          <div className={styles.recommendationGrid}>
            <article><span>{copy.lens}</span><h4>{result.lens.title}</h4><p>{result.lens.localizedNote}</p><Link href={l(locale, matchingVisitHref(result.lens.slug, result.lens.visits, result.region))} onClick={() => sendLensEvent(ANALYTICS_EVENTS.myKoreaLensRecommendationOpened, { destination: "korea_lens", result_id: result.id })}>{copy.openLens}<Icon name="arrow" size={15} /></Link></article>
            <article><span>{copy.cityGuide}</span><h4>{label(REGION_LABELS, result.region, locale)}</h4><p>{label(THEME_LABELS, result.theme, locale)} · {label(MOOD_LABELS, result.mood, locale)}</p><Link href={l(locale, `/spots?region=${result.region}`)} onClick={() => sendLensEvent(ANALYTICS_EVENTS.myKoreaLensRecommendationOpened, { destination: "city", result_id: result.id })}>{copy.exploreCity}<Icon name="arrow" size={15} /></Link></article>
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

      </section> : null}
    </div>
  );
}
