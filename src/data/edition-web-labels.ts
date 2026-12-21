import type { Locale } from "@/i18n/config";
export const EDITION_WEB_LABELS: Record<Locale, { films: string; day: string; pairing: string; confirmed: string; essay: string }> = {
  en: {films:"True Beauty → Street Food → Vincenzo",day:"Four stops · One Seoul day",pairing:"Editor's pairing",confirmed:"Screen connection · Working place",essay:"Why these places belong in one day"},
  ko: {films:"여신강림 → 길 위의 셰프들 → 빈센조",day:"네 장소 · 서울의 하루",pairing:"편집자가 연결한 장소",confirmed:"작품 연결 · 운영 중인 장소",essay:"이 장소들을 하루로 연결한 이유 (영문)"},
  ja: {films:"女神降臨 → ストリート・グルメ → ヴィンチェンツォ",day:"4か所 · ソウルの一日",pairing:"編集者が組み合わせた場所",confirmed:"作品との関連 · 営業中の場所",essay:"この場所を一日で巡る理由（英語）"},
  zh: {films:"女神降临 → 街头美食 → 文森佐",day:"四站 · 首尔一日",pairing:"编辑搭配地点",confirmed:"作品关联 · 正常运营场所",essay:"为何将这些地点串成一天（英文）"},
  "zh-hant": {films:"女神降臨 → 街頭絕味 → 黑道律師文森佐",day:"四站 · 首爾一日",pairing:"編輯搭配地點",confirmed:"作品關聯 · 正常營運場所",essay:"為何將這些地點串成一天（英文）"},
  es: {films:"True Beauty → Street Food → Vincenzo",day:"Cuatro paradas · Un día en Seúl",pairing:"Selección editorial",confirmed:"Relación con la obra · Lugar en actividad",essay:"Por qué unir estos lugares en un día (en inglés)"},
};
