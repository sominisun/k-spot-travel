import routeText from "./l10n/route-review.json";
import { isScreenVisit } from "./screen-visits";
import { lensRestaurantSlug } from "@/lib/lens-links";
import { restaurantFacts } from "./restaurant-review";
import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from "@/i18n/config";
import type { KoreaLensRecord, LensChoice } from "./korea-lens";
import { isBasicVisit } from "./basic-visit-travel";

type Weather = "jejuMuseum" | "coast" | "indoor" | "booking" | "hill" | "stream" | "forest" | "market";
type Access = "city" | "regional" | "jeju";
type Course = { hub: string; returnHub: string; access: Access; weather: Weather; start?: string; end?: string };

export const COURSE_PRACTICAL: Record<string, Record<string, Course>> = {
  "when-life-gives-you-tangerines": {
    "east-jeju": { hub: "제주 숙소", returnHub: "제주 숙소", access: "jeju", weather: "jejuMuseum" },
    "west-jeju": { hub: "제주 숙소", returnHub: "제주 숙소", access: "jeju", weather: "coast" },
  },
  "culinary-class-wars": {
    "market-seoul": { hub: "종로5가역", returnHub: "종로5가역", access: "city", weather: "market", end: "gwangjang-market" },
    "chef-table-seoul": { hub: "압구정로데오역", returnHub: "압구정로데오역", access: "city", weather: "booking", end: "trid-cheongdam" },
  },
  "squid-game": {
    "transit-seoul": { hub: "서울숲역", returnHub: "서울숲역", access: "city", weather: "indoor", end: "seoul-forest-station" },
    "neighborhood-seoul": { hub: "쌍문역", returnHub: "쌍문역", access: "city", weather: "indoor", end: "ssangnidan-gil" },
  },
  "kpop-demon-hunters": {
    "stage-light": { hub: "충무로역", returnHub: "충무로역", access: "city", weather: "hill" },
    "old-walls": { hub: "안국역", returnHub: "혜화역", access: "city", weather: "hill" },
  },
  "queen-of-tears": {
    "glass-kingdom": { hub: "여의나루역", returnHub: "여의나루역", access: "city", weather: "indoor" },
    "stone-house": { hub: "한성대입구역", returnHub: "한성대입구역", access: "city", weather: "indoor" },
  },
  "lovely-runner": {
    "confession-water": { hub: "수원역", returnHub: "수원역", access: "regional", weather: "stream" },
    "everyday-summer": { hub: "수원역", returnHub: "수원역", access: "regional", weather: "stream" },
  },
  "welcome-to-samdal-ri": {
    "forest-return": { hub: "제주 숙소", returnHub: "제주 숙소", access: "jeju", weather: "forest" },
    "wind-return": { hub: "제주 숙소", returnHub: "제주 숙소", access: "jeju", weather: "coast" },
  },
  "our-blues": {
    "market-day": { hub: "제주 숙소", returnHub: "제주 숙소", access: "jeju", weather: "market" },
    "shallow-sea": { hub: "제주 숙소", returnHub: "제주 숙소", access: "jeju", weather: "coast" },
  },
  "goblin": {
    "summoning-sea": { hub: "강릉역", returnHub: "강릉역", access: "regional", weather: "coast" },
    "winter-forest": { hub: "진부역", returnHub: "진부역", access: "regional", weather: "forest" },
  },
  "itaewon-class": {
    "build-the-room": { hub: "이태원역", returnHub: "녹사평역", access: "city", weather: "indoor", end: "녹사평역" },
    "earn-the-view": { hub: "녹사평역", returnHub: "회현역", access: "city", weather: "hill", start: "녹사평역", end: "남산 백범광장" },
  },
  "hometown-cha-cha-cha": {
    "market-neighbors": { hub: "포항역", returnHub: "포항역", access: "regional", weather: "market" },
    "boat-horizon": { hub: "포항역", returnHub: "포항역", access: "regional", weather: "hill" },
  },
  "twenty-five-twenty-one": {
    "one-tunnel": { hub: "전주역", returnHub: "전주역", access: "regional", weather: "stream" },
    "whole-youth": { hub: "전주역", returnHub: "전주역", access: "regional", weather: "stream", end: "jeonju-hanok-village" },
  },
  "kingdom": {
    "mungyeong-set": { hub: "문경버스터미널", returnHub: "문경버스터미널", access: "regional", weather: "forest" },
    "busan-forest": { hub: "노포역", returnHub: "노포역", access: "regional", weather: "forest" },
  },
  "hotel-del-luna": {
    "facade-first": { hub: "목포역", returnHub: "목포역", access: "regional", weather: "indoor" },
    "history-inside": { hub: "목포역", returnHub: "목포역", access: "regional", weather: "indoor" },
  },
  "fight-for-my-way": {
    "hocheon-daylight": { hub: "서면역", returnHub: "서면역", access: "regional", weather: "hill" },
    "hocheon-early-evening": { hub: "서면역", returnHub: "서면역", access: "regional", weather: "hill" },
  },
  "bon-appetit-your-majesty": {
    "paju-garden": { hub: "금촌역", returnHub: "금촌역", access: "regional", weather: "forest" },
    "hapcheon-production": { hub: "합천시외버스터미널", returnHub: "합천시외버스터미널", access: "regional", weather: "forest" },
  },
};

const HUB_NAMES: Record<string, string> = {
  "종로5가역": "Jongno 5(o)-ga Station",
  "압구정로데오역": "Apgujeong Rodeo Station",
  "서울숲역": "Seoul Forest Station",
  "쌍문역": "Ssangmun Station",
  "충무로역": "Chungmuro Station",
  "안국역": "Anguk Station",
  "혜화역": "Hyehwa Station",
  "여의나루역": "Yeouinaru Station",
  "한성대입구역": "Hansung Univ. Station",
  "수원역": "Suwon Station",
  "강릉역": "Gangneung Station",
  "진부역": "Jinbu Station",
  "이태원역": "Itaewon Station",
  "녹사평역": "Noksapyeong Station",
  "회현역": "Hoehyeon Station",
  "포항역": "Pohang Station",
  "전주역": "Jeonju Station",
  "문경버스터미널": "Mungyeong Bus Terminal",
  "노포역": "Nopo Station",
  "목포역": "Mokpo Station",
  "서면역": "Seomyeon Station",
  "금촌역": "Geumchon Station",
  "합천시외버스터미널": "Hapcheon Intercity Bus Terminal",
  "남산 백범광장": "Namsan Baekbeom Plaza"
};
export function practicalHubName(query: string, locale: Locale) {
  return locale === "ko" || !HUB_NAMES[query] ? query : `${HUB_NAMES[query]} (${query})`;
}
const ACCESS_NOTES = {
"paju-garden": {
  "url": "http://www.bcj.co.kr/map.html",
  "label": "Byukchoji Gardens",
  "en": "The garden’s desktop access guide lists Geumchon Station → local bus 061. Its older mobile guide lists other connections. Check live routing and the return service for your date; do not rely on an archived bus number or taxi price.",
  "ko": "정원 PC용 접근 안내는 금촌역 → 마을버스 061번입니다. 이전 모바일 안내에는 다른 연결편이 있어 방문일의 실시간 경로와 귀환편을 확인하세요. 과거 버스번호·택시요금을 확정값으로 쓰지 마세요.",
  "ja": "庭園のPC版案内は金村駅 → マウルバス061番。旧モバイル版は別の乗継案内です。訪問日の経路と復路を確認し、過去のバス番号・タクシー料金に依存しないでください。",
  "zh": "庭园电脑版指引为金村站 → 村庄巴士061，旧移动版列有不同接驳。请查出行当天的实时路线和返程，不要把旧公交号或出租车价格当作确定值。", "zh-hant": taiwanCopy("庭园电脑版指引为金村站 → 村庄巴士061，旧移动版列有不同接驳。请查出行当天的实时路线和返程，不要把旧公交号或出租车价格当作确定值。"),
  "es": "La guía de acceso de escritorio del jardín indica Geumchon → bus local 061; la antigua versión móvil muestra otras conexiones. Comprueba ruta y vuelta para tu fecha; no uses números de bus o tarifas antiguas como garantía."
},
"hapcheon-production": {
  "url": "https://www.hc.go.kr/06572/06699/06747.web?amode=view&cpage=13&gcode=1243&idx=9032486",
  "label": "Hapcheon County",
  "en": "Search 합천영상테마파크, 합천호수로 757. This Korean address is supported by the county; the KTO English address field differs. Do not navigate to Dongseo-ro 119. Park entry and the optional monorail are separate costs.",
  "ko": "합천영상테마파크, 합천호수로 757로 검색하세요. 군 자료와 일치하는 한국어 주소이며 KTO 영문 주소 항목은 다릅니다. 동서로 119로 길찾기하지 마세요. 공원 입장료와 선택 모노레일 비용은 별도입니다.",
  "ja": "「합천영상테마파크, 합천호수로 757」で検索。郡の資料と一致する韓国語住所を使用し、異なるKTO英語欄のDongseo-ro 119へ向かわないでください。入場と任意のモノレールは別料金です。",
  "zh": "搜索“합천영상테마파크, 합천호수로 757”。此韩文地址与郡资料一致，KTO英文字段不同。不要导航到Dongseo-ro 119。公园门票与可选单轨列车分别计费。", "zh-hant": taiwanCopy("搜索“합천영상테마파크, 합천호수로 757”。此韩文地址与郡资料一致，KTO英文字段不同。不要导航到Dongseo-ro 119。公园门票与可选单轨列车分别计费。"),
  "es": "Busca 합천영상테마파크, 합천호수로 757. El condado respalda esta dirección coreana; el campo inglés de KTO difiere. No navegues a Dongseo-ro 119. La entrada al parque y el monorraíl opcional se pagan aparte."
},
  "busan-forest": {
    "url": "https://www.visitbusan.net/index.do?lang_cd=ko&menuCd=DOM_000000201001001000&uc_seq=260",
    "label": "Visit Busan",
    "en": "Official approach: Nopo Station (Line 1) → village bus 2-3 → Midong Village. Check the return stop and last bus on your travel date; waiting and the final walk are extra.",
    "ko": "공식 접근 안내: 1호선 노포역 → 마을버스 2-3 → 미동마을 하차. 방문일의 돌아오는 정류장과 막차를 확인하세요. 대기·마지막 도보는 별도입니다.",
    "ja": "公式アクセス：1号線ノポ駅 → マウルバス2-3 → ミドン村。訪問日の復路乗り場・最終便を確認。待ち時間と最後の徒歩は別です。",
    "zh": "官方交通：1号线老圃站 → 村庄巴士2-3 → 美洞村。确认当天返程站点和末班车，等候及末段步行另计。", "zh-hant": taiwanCopy("官方交通：1号线老圃站 → 村庄巴士2-3 → 美洞村。确认当天返程站点和末班车，等候及末段步行另计。"),
    "es": "Acceso oficial: estación Nopo (línea 1) → bus local 2-3 → Midong Village. Confirma parada de vuelta y último bus para tu fecha; esperas y tramo a pie aparte."
  },
  "hocheon-daylight": {
    "url": "https://www.visitbusan.net/index.do?lang_cd=en&menuCd=DOM_000000301001001000&uc_seq=358",
    "label": "Visit Busan",
    "en": "Official approach: Bus 87 opposite Seomyeon Lotte Department Store → Hocheon Village Entrance. Confirm direction and return service; do not assume the return stop is at the same curb.",
    "ko": "공식 접근 안내: 서면 롯데백화점 맞은편에서 87번 → 호천마을입구. 운행 방향과 귀환편을 확인하고 같은 길가에서 돌아오는 버스를 탄다고 가정하지 마세요.",
    "ja": "公式アクセス：西面ロッテ百貨店の向かいから87番 → ホチョン村入口。方向と復路の運行を確認し、同じ側の乗り場と思い込まないでください。",
    "zh": "官方交通：西面乐天百货对面乘87路 → 虎川村入口。确认方向与返程班次，不要假定返程站在同一侧。", "zh-hant": taiwanCopy("官方交通：西面乐天百货对面乘87路 → 虎川村入口。确认方向与返程班次，不要假定返程站在同一侧。"),
    "es": "Acceso oficial: bus 87 frente a Lotte Department Store en Seomyeon → entrada de Hocheon Village. Confirma sentido y servicio de vuelta; la parada de regreso puede estar en otro lado."
  }
};

export const PRACTICAL_COPY = {
  en: {
    title: "Before you commit to this route", start: "Start", finish: "Finish → return", time: "Time boundary", budget: "Build your budget", weather: "Rain / changed plans", source: "Basis and limits", map: "Find the place", back: "Find the return hub", accommodation: "Your accommodation", go: "From your accommodation or the hub below, check the current route to the first place. A place pin is not a verified entrance.",
    return: "From the final place, check the route back via this hub to your accommodation. Save the return before setting out; optional detours require their own return plan.",
    local: "The selected duration covers the visit and editorial local movements, not a door-to-door trip. Add accommodation travel, waiting and optional detours separately.",
    regional: "Add the final bus/taxi connection to the selected visit time, plus both intercity journeys if coming from another city. Check the last return, seats and pickup before buying admission; a short visit does not make the journey short.",
    jeju: "Start from your Jeju accommodation, not Seoul. Add the outbound and return drive/bus plus waiting. Decide between a rental car and a quoted taxi before leaving; do not combine east and west branches into one short visit.",
    food: "Optional food/drink: KRW 15,000–25,000 per adult is an editorial allowance, not a checked menu price.",
    cost: "Add the admissions below, both transport journeys, local transfers and any parking. Transport has no fixed quote here, so a total is not promised. Shopping and optional paid experiences are extra.",
    booking: "Use the confirmed restaurant menu, deposit and cancellation terms instead of a generic meal allowance. No table is guaranteed. Add both transport journeys; do not count a deposit twice if it is credited to the bill.",
    noAdmission: "No fixed admission total is established for this selection. Check the venue before paying; absence of a price is not a free-entry claim.",
    basis: "Editorial connection between the listed places and transport hubs, not a measured journey or field-verified doorway. Place-specific source dates below remain unchanged. Current route, fare and access must be checked for your travel date.",
    weatherCopy: {
      jejuMuseum: "If open, keep the Haenyeo Museum; omit the Seongsan summit and Seopjikoji in strong wind or heavy rain. Finish at the museum and arrange the return to your accommodation there. If the museum is closed, postpone this branch.",
      coast: "In strong wind, high waves or heavy rain, omit the exposed coast and finish before entering it. Return from the arrival area to your transport hub/accommodation; postpone if a safe pickup is unavailable. A café does not make the coastal path safe.",
      indoor: "Keep only an open indoor venue or a seated meal in the same area; omit exposed optional walks. If the main venue is closed, finish and return via the listed hub. Confirm opening and any separate ticket before switching indoors.",
      booking: "Keep the confirmed table only if you can reach it safely. Omit outdoor add-ons; return from the restaurant after the meal. If cancelled or unavailable, choose an open nearby restaurant with displayed prices, not an unreserved chef table.",
      hill: "Omit steep slopes, stairs and wall walks when wet, icy or stormy. Finish at the public lower approach and return to the listed hub; do not assume an indoor shortcut or step-free access. Resume this branch another dry day.",
      stream: "Omit the lower stream path in rain or closures. Keep open street-level shops/cafés only where safely reachable, then return from the street-level area via the listed hub. Do not rejoin the closed lower path downstream.",
      forest: "Postpone the forest, garden or outdoor set in heavy rain, snow/ice or closure. If already there, finish at the public arrival area and use the return arranged in advance. Do not replace it with a distant branch in another city.",
      market: "Check the actual market date and individual stalls first. In rain, keep only safely accessible covered food seating; omit exposed browsing. If closed, eat at a confirmed open restaurant in the arrival area or return via the listed hub. An off-market day is not the same experience.",
    },
  },
  ko: {
    title: "이 코스를 선택하기 전에", start: "출발", finish: "마무리 → 귀환", time: "시간에 포함되는 범위", budget: "예산 구성", weather: "비·일정 변경", source: "근거와 확인 범위", map: "장소 찾기", back: "귀환 거점 찾기", accommodation: "본인 숙소", go: "본인 숙소 또는 아래 교통 거점에서 첫 장소까지 현재 경로를 확인하세요. 장소 핀은 검증된 출입문이 아닙니다.",
    return: "마지막 장소에서 아래 거점을 거쳐 숙소로 돌아갈 경로를 출발 전에 저장하세요. 선택 관광지를 추가하면 그곳에서의 귀환도 별도로 확인합니다.",
    local: "선택한 시간은 현지 방문과 편집상 지역 내 이동 기준입니다. 숙소 왕복·대기·선택 관광지 추가 시간은 별도입니다.",
    regional: "선택한 방문시간에 마지막 버스·택시 연결을 더하고, 다른 도시에서 오면 도시 간 왕복도 더하세요. 입장권 구매 전 막차·좌석·귀환 차량을 확인합니다. 짧게 관람해도 왕복은 짧아지지 않습니다.",
    jeju: "서울이 아닌 제주 숙소에서 출발하는 코스입니다. 숙소 왕복 운전·버스와 대기를 더하세요. 렌터카 또는 견적을 확인한 택시를 먼저 정하고 동·서부를 한 짧은 코스로 합치지 마세요.",
    food: "식음료는 선택 사항이며 성인 1인 KRW 15,000–25,000은 편집상 예산입니다. 확인된 메뉴 가격이 아닙니다.",
    cost: "아래 입장료에 교통 왕복·현지 환승·필요 시 주차비를 더하세요. 교통 견적이 확정되지 않아 총액으로 제시하지 않습니다. 쇼핑·선택 체험은 별도입니다.",
    booking: "일반 식비 예산 대신 확정한 식당의 메뉴·예약금·취소 조건을 적용하세요. 좌석을 보장하지 않습니다. 교통 왕복은 별도이며 식사대금에 차감되는 예약금을 중복 합산하지 마세요.",
    noAdmission: "이 선택의 입장료 총액은 확정하지 않았습니다. 결제 전에 시설에 확인하세요. 가격 미표기는 무료라는 뜻이 아닙니다.",
    basis: "장소와 교통 거점을 연결한 편집 안내이며 실측 이동이나 확인된 출입문이 아닙니다. 아래 장소별 출처 확인일은 유지합니다. 방문일의 경로·요금·출입 상태는 다시 확인하세요.",
    weatherCopy: {
      jejuMuseum: "개관 중이면 해녀박물관만 남기고 강풍·폭우에는 성산 정상과 섭지코지를 제외하세요. 박물관에서 마무리해 숙소로 돌아갈 교통편을 잡습니다. 박물관도 휴관이면 이 코스는 연기하세요.",
      coast: "강풍·높은 파도·폭우에는 노출된 해안 구간을 빼고 진입 전에 마무리하세요. 도착 구역에서 거점·숙소로 돌아가며 안전한 귀환 차량을 구할 수 없으면 연기합니다. 카페가 있어도 해안길이 안전해지는 것은 아닙니다.",
      indoor: "같은 지역의 운영 중인 실내 시설이나 좌석 있는 식사만 남기고 선택 야외 산책은 제외하세요. 핵심 시설도 닫혔으면 마무리해 표시한 거점으로 돌아갑니다. 실내로 바꾸기 전에 운영·별도 입장료를 확인하세요.",
      booking: "안전하게 도착할 수 있을 때 확정한 식사 예약만 유지하고 야외 추가 일정은 제외하세요. 식사 후 식당에서 귀환합니다. 취소·예약 불가 시 예약 없는 셰프 테이블을 기대하지 말고 근처 영업 중인 가격표 있는 식당을 고르세요.",
      hill: "젖거나 얼었거나 악천후이면 급경사·계단·성곽길을 제외하세요. 아래쪽 공공 접근 구역에서 마무리하고 표시한 거점으로 귀환합니다. 실내 지름길·무단차를 가정하지 말고 맑은 날 다시 방문하세요.",
      stream: "비나 통제 시 하천 하부 길은 제외하세요. 안전하게 접근 가능한 지상 상점·카페만 남기고 지상에서 표시한 거점으로 귀환합니다. 하류에서 통제된 길로 다시 합류하지 마세요.",
      forest: "폭우·눈·결빙·통제 시 숲·정원·야외 세트 방문을 연기하세요. 이미 도착했으면 공공 도착 구역에서 마무리하고 미리 잡은 교통편으로 귀환합니다. 다른 도시의 먼 선택지로 즉흥 대체하지 마세요.",
      market: "실제 장날과 개별 점포 운영을 먼저 확인하세요. 비가 오면 안전하게 접근 가능한 지붕 있는 식사 자리만 남기고 야외 구경은 제외합니다. 닫혔으면 도착 지역의 영업 확인 식당을 이용하거나 표시한 거점으로 귀환하세요. 비장날은 같은 경험이 아닙니다.",
    },
  },
  ja: {
    title: "このコースを選ぶ前に", start: "出発", finish: "終了 → 帰路", time: "時間の範囲", budget: "予算の内訳", weather: "雨・予定変更", source: "根拠と確認範囲", map: "場所を探す", back: "帰路の拠点を探す", accommodation: "自分の宿泊先", go: "宿泊先または下記の交通拠点から最初の場所までの現在の経路を確認。場所のピンは確認済みの入口ではありません。",
    return: "最後の場所から下記拠点を経て宿泊先へ戻る経路を出発前に保存。任意の寄り道を追加する場合、その場所からの帰路も別途確認してください。",
    local: "表示時間は現地訪問と編集上の地域内移動の目安。宿泊先との往復・待ち時間・任意の寄り道は別途です。",
    regional: "訪問時間に最後のバス・タクシー接続を加え、別都市から来る場合は都市間往復も加えてください。入場券購入前に最終便・座席・迎車を確認。短い見学でも往復は短くなりません。",
    jeju: "ソウルではなく済州の宿泊先から出発。車・バスの往復と待ち時間を追加し、レンタカーか見積済みタクシーを先に手配。東西のコースを短い一訪問にまとめないでください。",
    food: "飲食は任意。大人1人KRW 15,000–25,000は編集上の予算で、確認済みメニュー価格ではありません。",
    cost: "下記入場料に往復交通・現地乗継・必要な駐車料を加算。交通費は未確定なので総額を約束しません。買い物・任意体験は別途。",
    booking: "一般的な食費目安ではなく予約済み店のメニュー・予約金・取消条件を使用。席の保証はありません。往復交通は別途で、会計から差し引く予約金を二重計上しないでください。",
    noAdmission: "この選択の入場料総額は未確定。支払前に施設へ確認してください。価格未記載は無料という意味ではありません。",
    basis: "場所と交通拠点を結ぶ編集上の案内で、実測経路や確認済み入口ではありません。場所ごとの出典確認日は維持。訪問日の経路・料金・立入状況を再確認してください。",
    weatherCopy: {
      jejuMuseum: "開館中なら海女博物館を残し、強風・豪雨では城山頂上とソプチコジを除外。博物館で終了し宿泊先への交通を手配。博物館も休館なら延期してください。",
      coast: "強風・高波・豪雨時は露出した海岸を除き、入る前に終了。到着エリアから拠点・宿泊先へ戻り、安全な迎車がなければ延期。カフェがあっても海岸道の安全は保証されません。",
      indoor: "同じ地域の営業中の屋内施設か座れる食事だけ残し、任意の屋外散歩を省略。主要施設が閉まっていれば終了し表示拠点へ。屋内へ変更する前に営業時間と別料金を確認。",
      booking: "安全に着ける場合だけ確定した食事予約を維持し、屋外の追加予定を除外。食後は店から帰路へ。取消・満席なら予約なしの有名店を期待せず、近くの営業中で価格表示のある店を選びます。",
      hill: "濡れ・凍結・悪天候時は急坂・階段・城壁道を除外。下側の公共アクセス地点で終了し表示拠点へ戻ります。屋内の近道や段差なしを仮定せず、晴れた日に再訪。",
      stream: "雨や規制時は川沿いの低い道を除外。安全に行ける地上の店・カフェだけ残し、地上から表示拠点へ。下流から規制中の道へ再合流しないでください。",
      forest: "豪雨・雪・凍結・閉鎖時は森・庭園・屋外セットを延期。到着済みなら公共到着エリアで終了し、事前手配の交通で戻ります。別都市の遠い選択肢に即興で変更しないでください。",
      market: "実際の市開催日と店舗営業を先に確認。雨なら安全に行ける屋根付きの食事だけ残し、屋外散策を省略。閉まっていれば到着地域の営業確認済みの店か帰路へ。市のない日は同じ体験ではありません。",
    },
  },
  zh: {
    title: "选择这条路线前", start: "起点", finish: "结束 → 返程", time: "时间范围", budget: "预算组成", weather: "下雨或计划变化", source: "依据与核实范围", map: "查找地点", back: "查找返程枢纽", accommodation: "自己的住处", go: "从住处或下列交通枢纽查询到首个地点的实时路线。地点标记不是核实过的入口。",
    return: "出发前保存从最后一站经下列枢纽回住处的路线。增加可选景点时，要另外确认从那里返回的方法。",
    local: "所选时间包含当地参观和编辑估算的区域内移动；住处往返、等候及额外景点另加。",
    regional: "在参观时间之外加上最后一段公交或出租车；从其他城市出发时再加城际往返。买门票前确认末班、座位和返程接车。缩短参观不会缩短往返。",
    jeju: "从济州住处出发，不是从首尔。另加往返驾车或公交及等候时间。先确定租车或报价明确的出租车，不要把东西两条分支拼成短程。",
    food: "餐饮自选。成人每人KRW 15,000–25,000是编辑预算，并非核实菜单价格。",
    cost: "在下列门票外加往返交通、当地接驳及必要停车费。交通报价未确定，因此不承诺总价。购物和可选体验另计。",
    booking: "采用已确认餐厅的菜单、订金和取消条件，不套用一般餐费预算。不保证座位。往返交通另计；可抵餐费的订金不要重复计算。",
    noAdmission: "此选择的门票总额尚未确定。付款前向场地确认；未列价格不表示免费。",
    basis: "这是连接地点和交通枢纽的编辑指引，不是实测路线或已核实入口。保留各地点原核查日期。请重查出行当天的路线、票价和出入情况。",
    weatherCopy: {
      jejuMuseum: "开馆时保留海女博物馆；强风或暴雨时取消城山登顶和涉地可支。在博物馆结束并安排回住处。博物馆也闭馆则延期。",
      coast: "强风、大浪或暴雨时取消暴露海岸段，在进入前结束。从到达区域回枢纽或住处；无法安排安全接车则延期。有咖啡馆不代表海岸步道安全。",
      indoor: "仅保留同一区域正在开放的室内场馆或有座位的餐饮，取消可选户外散步。主场馆也关闭则结束并回标注枢纽。转室内前查开放情况和另购票要求。",
      booking: "仅在能安全到达时保留确认的用餐预约，取消户外附加安排。餐后从餐厅返程。取消或无座时，选择附近营业且标价的餐厅，不期待无需预约的名厨餐桌。",
      hill: "湿滑、结冰或恶劣天气时取消陡坡、楼梯和城墙步道。在下方公共到达区结束并回枢纽。不要假设有室内捷径或无台阶路线，晴天再来。",
      stream: "下雨或管制时取消河道下层步道。只保留可安全到达的地面商店或咖啡馆，从地面回枢纽。不要在下游重新进入封闭步道。",
      forest: "暴雨、雪、结冰或封闭时推迟森林、花园或户外片场。已到达则在公共到达区结束，乘提前安排的交通返程。不要临时换成另一城市的远处分支。",
      market: "先查实际开市日和摊位营业。雨天仅保留安全可达的有顶餐饮，取消露天闲逛。关闭时在到达区域找已确认营业的餐厅，或回枢纽。非集市日并非同样体验。",
    },
  }, "zh-hant": taiwanCopy({
    title: "选择这条路线前", start: "起点", finish: "结束 → 返程", time: "时间范围", budget: "预算组成", weather: "下雨或计划变化", source: "依据与核实范围", map: "查找地点", back: "查找返程枢纽", accommodation: "自己的住处", go: "从住处或下列交通枢纽查询到首个地点的实时路线。地点标记不是核实过的入口。",
    return: "出发前保存从最后一站经下列枢纽回住处的路线。增加可选景点时，要另外确认从那里返回的方法。",
    local: "所选时间包含当地参观和编辑估算的区域内移动；住处往返、等候及额外景点另加。",
    regional: "在参观时间之外加上最后一段公交或出租车；从其他城市出发时再加城际往返。买门票前确认末班、座位和返程接车。缩短参观不会缩短往返。",
    jeju: "从济州住处出发，不是从首尔。另加往返驾车或公交及等候时间。先确定租车或报价明确的出租车，不要把东西两条分支拼成短程。",
    food: "餐饮自选。成人每人KRW 15,000–25,000是编辑预算，并非核实菜单价格。",
    cost: "在下列门票外加往返交通、当地接驳及必要停车费。交通报价未确定，因此不承诺总价。购物和可选体验另计。",
    booking: "采用已确认餐厅的菜单、订金和取消条件，不套用一般餐费预算。不保证座位。往返交通另计；可抵餐费的订金不要重复计算。",
    noAdmission: "此选择的门票总额尚未确定。付款前向场地确认；未列价格不表示免费。",
    basis: "这是连接地点和交通枢纽的编辑指引，不是实测路线或已核实入口。保留各地点原核查日期。请重查出行当天的路线、票价和出入情况。",
    weatherCopy: {
      jejuMuseum: "开馆时保留海女博物馆；强风或暴雨时取消城山登顶和涉地可支。在博物馆结束并安排回住处。博物馆也闭馆则延期。",
      coast: "强风、大浪或暴雨时取消暴露海岸段，在进入前结束。从到达区域回枢纽或住处；无法安排安全接车则延期。有咖啡馆不代表海岸步道安全。",
      indoor: "仅保留同一区域正在开放的室内场馆或有座位的餐饮，取消可选户外散步。主场馆也关闭则结束并回标注枢纽。转室内前查开放情况和另购票要求。",
      booking: "仅在能安全到达时保留确认的用餐预约，取消户外附加安排。餐后从餐厅返程。取消或无座时，选择附近营业且标价的餐厅，不期待无需预约的名厨餐桌。",
      hill: "湿滑、结冰或恶劣天气时取消陡坡、楼梯和城墙步道。在下方公共到达区结束并回枢纽。不要假设有室内捷径或无台阶路线，晴天再来。",
      stream: "下雨或管制时取消河道下层步道。只保留可安全到达的地面商店或咖啡馆，从地面回枢纽。不要在下游重新进入封闭步道。",
      forest: "暴雨、雪、结冰或封闭时推迟森林、花园或户外片场。已到达则在公共到达区结束，乘提前安排的交通返程。不要临时换成另一城市的远处分支。",
      market: "先查实际开市日和摊位营业。雨天仅保留安全可达的有顶餐饮，取消露天闲逛。关闭时在到达区域找已确认营业的餐厅，或回枢纽。非集市日并非同样体验。",
    },
  }),
  es: {
    title: "Antes de elegir esta ruta", start: "Inicio", finish: "Final → regreso", time: "Qué incluye el tiempo", budget: "Composición del presupuesto", weather: "Lluvia o cambio de plan", source: "Base y límites", map: "Buscar lugar", back: "Buscar enlace de regreso", accommodation: "Tu alojamiento", go: "Consulta la ruta actual desde tu alojamiento o el enlace indicado hasta el primer lugar. Un punto del mapa no es una puerta verificada.",
    return: "Guarda antes de salir la vuelta desde el último lugar, pasando por este enlace, hasta tu alojamiento. Los desvíos opcionales necesitan su propio regreso.",
    local: "La duración elegida cubre la visita y los desplazamientos locales editoriales. Añade ida y vuelta al alojamiento, esperas y desvíos opcionales.",
    regional: "Añade el último enlace en bus o taxi y, si vienes de otra ciudad, ambos viajes interurbanos. Antes de comprar entradas, confirma el último regreso, las plazas y la recogida. Una visita corta no acorta el viaje.",
    jeju: "Sal desde tu alojamiento en Jeju, no desde Seúl. Añade ambos trayectos en coche o bus y las esperas. Decide antes entre coche alquilado y taxi presupuestado; no combines este y oeste en una visita corta.",
    food: "Comida/bebida opcional: KRW 15,000–25,000 por adulto es una previsión editorial, no un precio de menú verificado.",
    cost: "Suma entradas indicadas, ambos trayectos, conexiones locales y aparcamiento si procede. No hay presupuesto de transporte cerrado: no se promete un total. Compras y actividades opcionales aparte.",
    booking: "Usa el menú, depósito y condiciones de cancelación del restaurante confirmado, no una previsión genérica de comida. No se garantiza mesa. Añade ambos trayectos y no cuentes dos veces un depósito descontado de la cuenta.",
    noAdmission: "No se ha fijado un total de entradas para esta selección. Confirma con el recinto antes de pagar; no indicar precio no significa entrada gratuita.",
    basis: "Conexión editorial entre lugares y enlaces de transporte, no trayecto medido ni puerta comprobada en campo. Se conservan las fechas de las fuentes de cada lugar. Revisa ruta, tarifa y acceso para tu fecha.",
    weatherCopy: {
      jejuMuseum: "Si abre, conserva el Museo Haenyeo; omite la cima de Seongsan y Seopjikoji con viento fuerte o lluvia intensa. Termina en el museo y organiza allí la vuelta al alojamiento. Si también cierra, aplaza esta opción.",
      coast: "Con viento fuerte, oleaje o lluvia intensa, omite la costa expuesta y termina antes de entrar. Vuelve desde la zona de llegada al enlace/alojamiento; aplaza si no hay recogida segura. Un café no hace seguro el paseo costero.",
      indoor: "Conserva solo un recinto interior abierto o una comida sentada en la misma zona; omite paseos opcionales expuestos. Si cierra el lugar principal, termina y vuelve por el enlace indicado. Confirma apertura y entrada aparte antes de pasar al interior.",
      booking: "Mantén la mesa confirmada solo si puedes llegar con seguridad. Omite añadidos al aire libre y vuelve desde el restaurante tras comer. Si se cancela o no hay plaza, elige un local cercano abierto con precios visibles, no una mesa de chef sin reserva.",
      hill: "Omite pendientes, escaleras y murallas con suelo mojado, hielo o temporal. Termina en el acceso público inferior y vuelve al enlace indicado. No supongas atajos interiores ni acceso sin escalones; retoma otro día seco.",
      stream: "Omite el paseo inferior del arroyo con lluvia o cierre. Conserva solo tiendas/cafés seguros a nivel de calle y vuelve desde allí al enlace indicado. No te reincorpores aguas abajo al camino cerrado.",
      forest: "Aplaza bosque, jardín o plató exterior con lluvia intensa, nieve, hielo o cierre. Si ya llegaste, termina en el área pública de llegada y usa el regreso organizado antes. No improvises otra opción lejana en otra ciudad.",
      market: "Confirma la fecha real de mercado y cada puesto. Con lluvia, conserva solo comida cubierta accesible con seguridad y omite el paseo expuesto. Si cierra, elige un restaurante abierto confirmado en la zona de llegada o vuelve. Fuera del día de mercado no es la misma experiencia.",
    },
  },
} satisfies Record<Locale, { [key: string]: string | Record<Weather, string> }>;

export function getCoursePractical(lens: KoreaLensRecord, choice: LensChoice, locale: Locale) {
  if (isBasicVisit(lens.slug) || isScreenVisit(lens.slug)) return undefined;
  const course = COURSE_PRACTICAL[lens.slug]?.[choice.id];
  if (!course) return undefined;
  const places = choice.experienceIds.map(id => lens.experiences.find(e => e.id === id)).filter(e => e && !e.isOptional && e.placeSlug !== "current-area-plan-b").map(e => lens.places.find(p => p.slug === e!.placeSlug)!);
  const resolve = (value: string | undefined, fallback: typeof places[number]) => {
    const p = lens.places.find(p => p.slug === value) ?? (!value ? fallback : undefined);
    const restaurantSlug = p ? lensRestaurantSlug(p.slug) : undefined;
    return p ? { label: p.name, query: (restaurantSlug ? restaurantFacts[restaurantSlug].mapQuery : undefined) ?? p.navigationQuery ?? p.koreanName } : { label: value!, query: value! };
  };
  const start = resolve(course.start, places[0]);
  start.label = practicalHubName(start.label, locale);
  const finish = resolve(course.end, places[places.length - 1]);
  finish.label = practicalHubName(finish.label, locale);
  const accessNote = ACCESS_NOTES[(choice.id === "hocheon-early-evening" ? "hocheon-daylight" : choice.id) as keyof typeof ACCESS_NOTES];
  const copy = PRACTICAL_COPY[locale];
  const lodging = course.returnHub.endsWith("숙소");
  const atStart = course.hub === start.query;
  const atEnd = course.returnHub === finish.query;
  const outward = course.hub.endsWith("숙소") || atStart ? copy.accommodation : practicalHubName(course.hub, locale);
  const homeward = lodging || atEnd ? copy.accommodation : practicalHubName(course.returnHub, locale);
  const outbound = `${outward} → ${start.label}`;
  const inbound = `${finish.label} → ${homeward}`;
  const returnQuery = lodging || atEnd ? finish.query : course.returnHub;
  const goNote = atStart || course.hub.endsWith("숙소") ? routeText.viaHub[locale] : copy.go;
  const backNote = atEnd || lodging ? routeText.fromHub[locale] : copy.return;
  return { ...course, start, finish, outbound, inbound, returnQuery, goNote, backNote, accessNote: accessNote ? { text: accessNote[locale], url: accessNote.url, label: accessNote.label, checkedAt: "2026-09-20" } : undefined, copy: PRACTICAL_COPY[locale], admissions: places.flatMap(p => p.operationalFacts.filter(f => f.kind === "admission").map(f => ({ ...f, place: p.name }))), sources: lens.evidence.filter(e => places.some(p => p.officialSourceIds.includes(e.id))) };
}
