import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from "@/i18n/config";
export const HOME_CITY_COPY: Record<Locale, { citiesKicker: string; cityDescriptions: Record<"Seoul" | "Jeju" | "Busan", string> }> = {
  en: { citiesKicker: "CHOOSE A CITY", cityDescriptions: { Seoul: "Subway scenes, neighborhood life and the city beneath global hits.", Jeju: "Sea labor, distance and the volcanic coast behind island stories.", Busan: "Harbor scale, hillside streets and screen journeys beyond Seoul." } },
  ko: { citiesKicker: "도시로 선택하기", cityDescriptions: { Seoul: "작품 속 지하철과 동네에서 만나는 서울의 일상.", Jeju: "섬 이야기의 바탕이 된 해녀의 삶과 화산 해안.", Busan: "항구와 산복도로에서 이어가는 서울 밖의 작품 여행." } },
  ja: { citiesKicker: "都市から選ぶ", cityDescriptions: { Seoul: "作品に登場する地下鉄や街並みから、ソウルの日常へ。", Jeju: "海女の暮らしと火山の海岸から、島の物語をたどる。", Busan: "港と丘の街並みで、ソウルの外へ続く作品の旅。" } },
  zh: { citiesKicker: "按城市选择", cityDescriptions: { Seoul: "从作品中的地铁和街区，走进首尔日常。", Jeju: "从海女生活与火山海岸，认识岛屿故事的背景。", Busan: "沿港口与山坡街道，继续首尔以外的影视旅行。" } }, "zh-hant": taiwanCopy({ citiesKicker: "按城市选择", cityDescriptions: { Seoul: "从作品中的地铁和街区，走进首尔日常。", Jeju: "从海女生活与火山海岸，认识岛屿故事的背景。", Busan: "沿港口与山坡街道，继续首尔以外的影视旅行。" } }),
  es: { citiesKicker: "ELIGE UNA CIUDAD", cityDescriptions: { Seoul: "Del metro y los barrios de tus series a la vida cotidiana de Seúl.", Jeju: "La vida de las haenyeo y la costa volcánica detrás de las historias de la isla.", Busan: "Puertos y calles en las colinas para seguir el viaje más allá de Seúl." } },
};
