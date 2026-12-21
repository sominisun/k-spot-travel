import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from "@/i18n/config";

export const DISCOVERY_LABELS: Record<Locale, { stories: string; places: string; editions: string; essentials: string; freeRoutes: string }> = {
  en: { stories: "Screen-inspired trips", places: "Places", editions: "Trip Editions", essentials: "Travel essentials", freeRoutes: "Free routes" },
  ko: { stories: "작품으로 찾는 여행", places: "장소 찾기", editions: "Trip Editions", essentials: "여행 준비", freeRoutes: "무료 코스" },
  ja: { stories: "作品から旅を探す", places: "場所を探す", editions: "Trip Editions", essentials: "旅の準備", freeRoutes: "無料ルート" },
  zh: { stories: "跟着作品旅行", places: "探索地点", editions: "Trip Editions", essentials: "旅行准备", freeRoutes: "免费路线" }, "zh-hant": taiwanCopy({ stories: "跟着作品旅行", places: "探索地点", editions: "Trip Editions", essentials: "旅行准备", freeRoutes: "免费路线" }),
  es: { stories: "Viajes de pantalla", places: "Lugares", editions: "Trip Editions", essentials: "Prepara tu viaje", freeRoutes: "Rutas gratuitas" },
};

export function discoveryNavigation(locale: Locale) {
  const labels = DISCOVERY_LABELS[locale];
  return [
    { href: "/shows", label: labels.stories },
    { href: "/spots", label: labels.places },
    { href: "/editions", label: labels.editions },
    { href: "/guide", label: labels.essentials },
  ];
}
