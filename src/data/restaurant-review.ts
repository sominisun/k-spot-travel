import type { Locale } from '@/i18n/config';
import { taiwanCopy } from '@/i18n/traditional';
import copy from './l10n/restaurant-review.json';

export const RESTAURANT_CHECKED_AT = '2026-10-01';
const RECHECKED_2026_12 = ["gwangjang-bindaetteok-alley", "myeongdong-kyoja", "toledo-pasta-bar", "tosokchon-samgyetang"];
type BookingMode = 'global' | 'korean' | 'onsite' | 'hold';
export interface RestaurantFacts {
  name: string; koreanName: string; address: string; area: string; mapQuery: string;
  mode: BookingMode; bookingUrl?: string; sources: { title: string; url: string }[];
}
const source = (title: string, url: string) => ({ title, url });
const global = (slug: string) => `https://www.catchtable.net/shop/${slug}`;
export const restaurantFacts: Record<string, RestaurantFacts> = {
  'toledo-pasta-bar': {name:'Vesuvio Seoul',koreanName:'베수비오',address:'2F, 28 Dasan-ro 24-gil, Jung-gu, Seoul',area:'Sindang, Jung-gu',mapQuery:'베수비오 서울 중구 다산로24길 28',mode:'global',bookingUrl:global('vesuvio'),sources:[source('CATCHTABLE · chef listing / booking',global('vesuvio')),source('CATCHTABLE · course and pairing prices',global('vesuvio')+'/menus'),source('CATCHTABLE · address / hours / conditions',global('vesuvio')+'/info')]},
  'trid-seoul': {name:'Trid',koreanName:'트리드',address:'2F, 16 Seolleung-ro 162-gil, Gangnam-gu, Seoul',area:'Cheongdam, Gangnam-gu',mapQuery:'트리드 서울 강남구 선릉로162길 16',mode:'global',bookingUrl:global('trid'),sources:[source('CATCHTABLE · menu',global('trid')+'/menus'),source('CATCHTABLE · location',global('trid')+'/info')]},
  'choi-dot': {name:'Choi Dot',koreanName:'쵸이닷',address:'3F, 457 Dosan-daero, Gangnam-gu, Seoul',area:'Cheongdam, Gangnam-gu',mapQuery:'쵸이닷 서울 강남구 도산대로 457',mode:'global',bookingUrl:global('choidot'),sources:[source('CATCHTABLE · menu / booking',global('choidot')),source('CATCHTABLE · conditions / address',global('choidot')+'/info')]},
  'tian-mi-mi': {name:'Tianmimi — Hongdae',koreanName:'티엔미미 홍대점',address:'4F, Mercure Ambassador, 144 Yanghwa-ro, Mapo-gu, Seoul',area:'Hongdae, Mapo-gu',mapQuery:'티엔미미 홍대점 서울 마포구 양화로 144',mode:'global',bookingUrl:global('tianmimihongdae'),sources:[source('Mercure Ambassador · Hongdae restaurant','https://m.ambatel.com/mercure/hongdae/en/diningView.do?dining_contents_seq=131'),source('CATCHTABLE · menu',global('tianmimihongdae')+'/menus')]},
  'fabri-kitchen': {name:'Fabri Kitchen — Dosan',koreanName:'파브리키친 도산',address:'2F, 14 Eonju-ro 152-gil, Gangnam-gu, Seoul',area:'Dosan, Gangnam-gu',mapQuery:'파브리키친 서울 강남구 언주로152길 14',mode:'korean',bookingUrl:'https://app.catchtable.co.kr/ct/shop/fabri_kitchen',sources:[source('CATCHTABLE Korea · venue notice / menu / address','https://app.catchtable.co.kr/ct/shop/fabri_kitchen')]},
  'deepin': {name:'Deepin Dining & Wine — Sindang',koreanName:'디핀 신당',address:'411 Toegye-ro, Jung-gu, Seoul',area:'Sindang, Jung-gu',mapQuery:'디핀 신당 서울 중구 퇴계로 411',mode:'global',bookingUrl:global('deepin'),sources:[source('CATCHTABLE · conditions / address',global('deepin')+'/info'),source('CATCHTABLE · prices',global('deepin'))]},
  'mosu-seoul': {name:'Mosu Seoul',koreanName:'모수 서울',address:'4 Hoenamu-ro 41-gil, Yongsan-gu, Seoul',area:'Yongsan-gu',mapQuery:'모수 서울 용산구 회나무로41길 4',mode:'global',bookingUrl:global('tempmosuseoul'),sources:[source('MOSU · official reservation / address','https://mosuseoul.com'),source('CATCHTABLE · menu',global('tempmosuseoul')+'/menus')]},
  'myeongdong-kyoja': {name:'Myeongdong Kyoja — Main Branch',koreanName:'명동교자 본점',address:'129 Toegye-ro, Jung-gu, Seoul',area:'Myeongdong, Jung-gu',mapQuery:'명동교자 본점 서울 중구 퇴계로 129',mode:'onsite',sources:[source('MICHELIN · listing / contact (still shows the former address; the restaurant’s own site, mdkj.co.kr, gives 129 Toegye-ro)','https://guide.michelin.com/en/seoul-capital-area/kr-seoul/restaurant/myeongdong-kyoja')]},
  'tosokchon-samgyetang': {name:'Tosokchon Samgyetang',koreanName:'토속촌 삼계탕',address:'5 Jahamun-ro 5-gil, Jongno-gu, Seoul',area:'Seochon, Jongno-gu',mapQuery:'토속촌 삼계탕 서울 종로구 자하문로5길 5',mode:'onsite',sources:[source('Seoul Tourism · contact / menu languages','https://english.visitseoul.net/PalaceArea/TosokchonSamgyetang/ENPywjsmm')]},
  'haenyeo-kitchen': {name:"Haenyeo Kitchen — Jongdal",koreanName:'해녀의부엌 종달점',address:'2265 Haemajihaean-ro, Gujwa-eup, Jeju-si, Jeju-do',area:'Jongdal, east Jeju',mapQuery:'해녀의부엌 종달점 제주 제주시 구좌읍 해맞이해안로 2265',mode:'global',bookingUrl:global('haenyeo_kitchen_jongdal'),sources:[source('Haenyeo Kitchen · official Jongdal programme','https://en.haenyeokitchen.com/branch/jongdal'),source('CATCHTABLE · calendar',global('haenyeo_kitchen_jongdal'))]},
  'gwangjang-bindaetteok-alley': {name:'Gwangjang Market Food Alley',koreanName:'광장시장 먹자골목',address:'88 Changgyeonggung-ro, Jongno-gu, Seoul',area:'Jongno-gu',mapQuery:'광장시장 서울 종로구 창경궁로 88',mode:'onsite',sources:[source('Korea Tourism Organization · food street','https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=106345'),source('Seoul Tourism · market and food alley hours, subway exit','https://english.visitseoul.net/shopping/Gwangjang-Market/ENP000286'),source('Seoul Metropolitan Government · 2026 market inspection and stall measures','https://www.seoul.go.kr/news/news_report.do?nttNo=458310&srchCtgry=464')]},
};
function traditionalRestaurant(text: string) {
  return taiwanCopy(text).replaceAll("專案", "項目").replaceAll("郵箱", "電子郵件").replaceAll("手機號", "手機號碼").replaceAll("加項", "加購項目");
}
export function restaurantReview(slug: string, locale: Locale) {
  const item = copy[slug as keyof typeof copy];
  if (!item) throw new Error(`Missing restaurant review: ${slug}`);
  const text = locale === 'zh-hant'
    ? Object.fromEntries(Object.entries(item.zh).map(([k,v]) => [k,traditionalRestaurant(v)])) as typeof item.en
    : item[locale];
  return {...restaurantFacts[slug], ...text, checkedAt: RECHECKED_2026_12.includes(slug) ? '2026-12-20' : RESTAURANT_CHECKED_AT};
}
const labels = {
  intro:['Choose a specific branch, check the booking route and total cost, and keep a nearby alternative if no table is available.','정확한 지점·예약 경로·총비용을 비교하고, 자리가 없을 때 같은 동선에서 고를 대안까지 확인하세요.','店舗・予約方法・総額を比べ、席がない場合は同じエリアの代案も確認しましょう。','比较具体分店、预约方式和总费用，无位时也能在同一区域选择替代餐食。','Compara sucursal, vía de reserva y coste total, con una alternativa cercana si no hay mesa.'],
  guide:['Booking guide','예약 가이드','予約ガイド','预约指南','Guía de reservas'],
  deepinCuisine:['Dinner & wine','디너·와인','ディナー・ワイン','晚餐与葡萄酒','Cena y vino'],
  italian:['Italian','이탈리안','イタリアン','意大利料理','Italiana'],
  classics:['Local meals & dining experiences','현지 식사·다이닝 체험','街の食事・ダイニング体験','当地餐食与餐饮体验','Comidas locales y experiencias gastronómicas'],
  price:['Price & what is included','가격·포함 조건','料金と含まれるもの','价格与包含项目','Precio y qué incluye'],
  alternative:['If you cannot book or wait','예약·대기가 어려울 때','予約・待機が難しいとき','无法预约或等待时','Si no puedes reservar o esperar'],
  sources:['Sources checked online','온라인 확인 근거','オンライン確認資料','在线核对来源','Fuentes consultadas en línea'],
  checked:['Online information checked','온라인 정보 확인일','オンライン情報確認日','在线信息核对日期','Información comprobada en línea'],
  global:['International booking','해외 방문자 예약','海外向け予約','海外访客预约','Reserva internacional'],
  korean:['Korean booking page','한국어 예약 페이지','韓国語予約ページ','韩文预约页面','Página de reservas en coreano'],
  onsite:['On-site / contact first','현장 이용·사전 문의','現地利用・事前相談','现场用餐／提前咨询','En persona / consulta previa'],
  hold:['Booking unconfirmed','현재 예약 미확인','現在の予約未確認','当前预约未确认','Reserva sin confirmar'],
  area:['Neighbourhood','지역·지점','エリア・店舗','区域与分店','Zona y sucursal'],
  former:['Published former location; do not travel without new confirmation.','게시된 기존 주소이며 현재 영업·예약 확인 전 방문하지 마세요.','掲載された旧所在地です。現行営業・予約の確認なしに訪ねないでください。','这是公布的原地址，未重新确认营业和预约前请勿前往。','Dirección anterior publicada; no vayas sin confirmar la operación actual.'],
  globalHelp:['CATCHTABLE Global supports email registration without a Korean phone number. Check deposit, cancellation and final total, then save the confirmation. Listing availability is not a confirmed reservation.','캐치테이블 글로벌은 한국 전화번호 없이 이메일 가입을 지원합니다. 예약금·취소 조건·최종 총액을 확인하고 완료 확인서를 저장하세요. 매장 목록이 보이는 것만으로 예약이 확정되지는 않습니다.','CATCHTABLE Globalは韓国の電話番号なしでメール登録が可能。予約金・取消条件・最終総額を確認し、確認書を保存。店舗掲載だけでは予約確定になりません。','CATCHTABLE Global支持无需韩国手机号的邮箱注册。确认订金、取消条款及最终总额后保存确认信息；页面有餐厅不等于已预约成功。','CATCHTABLE Global admite registro por correo sin teléfono coreano. Revisa depósito, cancelación y total final, y guarda la confirmación. Ver el local no significa tener reserva.'],
} as const;
export function restaurantLabel(key: keyof typeof labels, locale: Locale) {
  const index = ['en','ko','ja','zh','es'].indexOf(locale === 'zh-hant' ? 'zh' : locale);
  const text = labels[key][index];
  return locale === 'zh-hant' ? traditionalRestaurant(text) : text;
}
