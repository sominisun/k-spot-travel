import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from "@/i18n/config";

// Display names only. Korean navigation queries and source addresses remain unchanged.
const NAMES: Record<string, [string, string, string, string, string]> = {
  "jeju-haenyeo-museum": ["Jeju Haenyeo Museum", "제주해녀박물관", "済州海女博物館", "济州海女博物馆", "Museo de las Haenyeo de Jeju"],
  "seongsan-ilchulbong": ["Seongsan Ilchulbong", "성산일출봉", "城山日出峰", "城山日出峰", "Seongsan Ilchulbong"],
  "seopjikoji": ["Seopjikoji", "섭지코지", "ソプジコジ", "涉地可支", "Seopjikoji"],
  "handam-coastal-trail": ["Handam Coastal Trail", "한담해안산책로", "ハンダム海岸遊歩道", "汉潭海岸步道", "Sendero costero de Handam"],
  "gwangjang-market": ["Gwangjang Market", "광장시장", "広蔵市場", "广藏市场", "Gwangjang Market"],
  "trid-cheongdam": ["Trid", "트리드", "Trid", "Trid", "Trid"],
  "current-area-plan-b": ["A verified Plan B", "확인한 대안 장소", "確認済みの代替先", "已核实的备选地点", "Una alternativa verificada"],
  "seoul-forest-station": ["Seoul Forest Station", "서울숲역", "ソウルの森駅", "首尔森林站", "Estación Seoul Forest"],
  "ssangnidan-gil": ["Ssangnidan-gil", "쌍리단길", "サンニダンギル", "双里团路", "Ssangnidan-gil"],
  "namsan-park": ["Namsan Park", "남산공원", "南山公園", "南山公园", "Parque Namsan"],
  "namsan-seoul-tower": ["N Seoul Tower", "N서울타워", "Nソウルタワー", "N首尔塔", "N Seoul Tower"],
  "naksan-park": ["Naksan Park & Fortress Wall", "낙산공원·성곽", "駱山公園・城壁", "骆山公园与城墙", "Parque Naksan y muralla"],
  "bukchon-hanok-village": ["Bukchon Hanok Village", "북촌한옥마을", "北村韓屋村", "北村韩屋村", "Bukchon Hanok Village"],
  "the-hyundai-seoul": ["The Hyundai Seoul", "더현대 서울", "ザ・現代ソウル", "现代首尔", "The Hyundai Seoul"],
  "korean-stone-art-museum": ["Korean Stone Art Museum", "우리옛돌박물관", "韓国石造博物館", "韩国石造艺术博物馆", "Korean Stone Art Museum"],
  "hwahongmun-gate": ["Hwahongmun Gate", "화홍문", "華虹門", "华虹门", "Puerta Hwahongmun"],
  "haenggung-dong-streets": ["Haenggung-dong", "행궁동", "行宮洞", "行宫洞", "Haenggung-dong"],
  "andol-oreum-secret-forest": ["Andol Oreum Secret Forest", "안돌오름 비밀의숲", "アンドルオルム秘密の森", "安乭岳秘密森林", "Bosque secreto de Andol Oreum"],
  "gwaneumsa-temple": ["Gwaneumsa Temple", "관음사", "観音寺", "观音寺", "Templo Gwaneumsa"],
  "sinchang-windmill-coastal-road": ["Sinchang Windmill Coastal Road", "신창풍차해안도로", "新昌風車海岸道路", "新昌风车海岸道路", "Carretera costera de Sinchang"],
  "goseong-five-day-market": ["Goseong Five-Day Market", "고성오일시장", "古城五日市場", "高城五日市场", "Mercado de cinco días de Goseong"],
  "geumneung-beach": ["Geumneung Beach", "금능해수욕장", "金陵海水浴場", "金陵海滩", "Playa Geumneung"],
  "jumunjin-breakwater": ["Jumunjin Breakwater", "주문진 방사제", "注文津防波堤", "注文津防波堤", "Espigón de Jumunjin"],
  "woljeongsa-fir-forest": ["Woljeongsa Fir Forest", "월정사 전나무숲", "月精寺モミの森", "月精寺冷杉林", "Bosque de abetos de Woljeongsa"],
  "itaewon-street": ["Itaewon Main Street & Alleys", "이태원 거리·골목", "梨泰院の通りと路地", "梨泰院街道与小巷", "Calles de Itaewon"],
  "cheongha-market": ["Cheongha Traditional Market", "청하공진시장", "清河コンジン市場", "清河公津市场", "Mercado de Cheongha"],
  "sabang-memorial-park": ["Sabang Memorial Park", "사방기념공원", "砂防記念公園", "砂防纪念公园", "Parque conmemorativo Sabang"],
  "hanbyeok-tunnel": ["Hanbyeok Tunnel", "한벽굴", "ハンビョクトンネル", "寒碧隧道", "Túnel Hanbyeok"],
  "jeonju-hanok-village": ["Jeonju Hanok Village", "전주한옥마을", "全州韓屋村", "全州韩屋村", "Jeonju Hanok Village"],
  "mungyeongsaejae-open-set": ["Mungyeongsaejae Open Set", "문경새재 오픈세트장", "聞慶セジェ・オープンセット", "闻庆新岭摄影场", "Plató de Mungyeongsaejae"],
  "ahopsan-forest": ["Ahopsan Forest", "아홉산숲", "アホプサンの森", "Ahopsan（아홉산숲）", "Bosque Ahopsan"],
  "mokpo-modern-history-museum-1": ["Mokpo Modern History Museum 1", "목포근대역사관 1관", "木浦近代歴史館1館", "木浦近代历史馆1馆", "Museo de Historia Moderna de Mokpo, edificio 1"],
  "hocheon-cultural-platform": ["Hocheon Cultural Platform", "호천문화플랫폼", "虎川文化プラットフォーム", "虎川文化平台", "Plataforma cultural Hocheon"],
  "byukchoji-gardens": ["Byukchoji Gardens", "벽초지수목원", "碧草池樹木園", "碧草池树木园", "Jardines Byukchoji"],
  "hapcheon-film-park": ["Hapcheon Film Park", "합천영상테마파크", "陜川映像テーマパーク", "陕川影视主题公园", "Parque cinematográfico de Hapcheon"],
  "sewoon-cheonggye": ["Sewoon Cheonggye (Geumga Plaza)", "세운청계상가", "世運清渓商街（クムガプラザ）", "世运清溪商街（金加大厦）", "Sewoon Cheonggye (Geumga Plaza)"],
  "sewoon-sangga": ["Sewoon Sangga", "세운상가", "世運商街", "世运商街", "Sewoon Sangga"],
  "nami-island": ["Nami Island", "남이섬", "南怡島", "南怡岛", "Isla Nami"],
  "dongdaemun-market": ["Dongdaemun Shopping Complex neighborhood", "동대문종합시장 주변", "東大門総合市場周辺", "东大门综合市场周边", "Entorno del complejo comercial Dongdaemun"],
  "bulgwangcheon-stream": ["Bulgwangcheon Stream", "불광천", "仏光川", "佛光川", "Arroyo Bulgwangcheon"],
  "sunshine-studio": ["Sunshine Studio", "선샤인스튜디오", "サンシャインスタジオ", "Sunshine Studio", "Sunshine Studio"],
};
const INDEX: Record<Locale, number> = { en: 0, ko: 1, ja: 2, zh: 3, "zh-hant": 3, es: 4 };
export function placeDisplayName(slug: string, locale: Locale, fallback: string): string {
  const name = NAMES[slug]?.[INDEX[locale]] ?? fallback;
  return locale === "zh-hant" ? taiwanCopy(name) : name;
}
