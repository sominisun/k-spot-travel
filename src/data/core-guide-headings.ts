import type { Locale } from '@/i18n/config';
import { taiwanCopy } from '@/i18n/traditional';

const KEYS = ['fit', 'skip', 'return', 'budget', 'weather', 'detail'] as const;
type Headings = [string, string, string, string, string, string];
const HEADINGS: Record<string, Record<Exclude<Locale, 'zh-hant'>, Headings>> = {
  'airport-to-seoul': {
    en: ['Choose transport by your hotel', 'When the fastest train is a detour', 'Plan the airport return', 'Airport-rail fares and a two-person budget', 'Keep a rail alternative', 'Late arrival and ticket restrictions'],
    ko: ['숙소 위치에 맞는 교통편', '빠른 열차가 오히려 돌아갈 때', '공항으로 돌아가는 시간 계산', '공항철도 요금과 2인 왕복 예산', '도로가 막힐 때 철도 대안', '심야 도착·승차권 제한 확인'],
    ja: ['宿の場所に合う交通手段', '速い列車が遠回りになる場合', '空港への帰路を逆算', '空港鉄道の運賃と2人の往復予算', '道路が混むときの鉄道案', '深夜到着と乗車券の制限'],
    zh: ['按酒店位置选交通', '快车也可能绕远路', '倒推返程去机场的时间', '机场铁路票价与双人往返预算', '堵车时保留铁路备选', '深夜抵达与车票限制'],
    es: ['Elige transporte según tu hotel', 'Cuándo el tren rápido supone un rodeo', 'Calcula la vuelta al aeropuerto', 'Tarifas de tren y presupuesto para dos', 'Conserva una alternativa en tren', 'Llegadas nocturnas y límites del billete'],
  },
  'tmoney-and-subway': {
    en: ['Choose a card for your actual journeys', 'Journeys a city pass may exclude', 'Check the last complete connection', 'T-money versus a short-term pass: costs', 'Rain and accessible station exits', 'Pass validity and payment failures'],
    ko: ['실제 이동 횟수로 교통카드 선택', '도시 교통패스에서 빠지는 구간', '마지막 환승까지 가능한 막차', 'T-money와 단기 패스 비용 비교', '비 오는 날 출구·접근성 확인', '패스 사용 기간·결제 실패 대처'],
    ja: ['実際の移動回数でカードを選ぶ', '都市パスの対象外区間', '最後の乗換まで可能な終電', 'T-moneyと短期パスの費用比較', '雨の日の出口と段差', 'パスの有効期間・決済できない場合'],
    zh: ['按实际行程选交通卡', '城市通票不包含的路段', '确认能完成全部换乘的末班车', 'T-money与短期通票费用比较', '雨天出口与无障碍通行', '通票有效期与付款失败处理'],
    es: ['Elige tarjeta según tus trayectos', 'Trayectos fuera del abono urbano', 'Comprueba el último enlace completo', 'T-money frente al abono: compara costes', 'Salidas accesibles cuando llueve', 'Validez del abono y fallos de pago'],
  },
  'booking-restaurants-catchtable': {
    en: ['Match the booking to your day', 'When to choose a walk-in meal', 'Get home after a late meal', 'Meal cost, deposit and refund are different', 'Rain does not cancel the booking terms', 'Foreign-card booking and failed payments'],
    ko: ['지점·시간·인원을 일정에 맞추기', '예약 대신 현장 식사를 고를 때', '늦은 식사 뒤 귀환 교통', '식사비·보증금·환불 구분', '우천 시에도 취소 조건 확인', '외국인 예약 경로·결제 실패 대처'],
    ja: ['店舗・時刻・人数を旅程に合わせる', '予約なしの食事を選ぶ場合', '遅い食事後の帰り方', '食事代・予約金・返金の違い', '雨天でもキャンセル条件を確認', '海外カードでの予約と決済失敗'],
    zh: ['核对分店、时间与用餐人数', '何时改选无需预约的餐厅', '晚餐结束后的返程', '分清餐费、订金与退款', '下雨也要核对取消条款', '外国游客预约与付款失败处理'],
    es: ['Encaja sucursal, hora y comensales', 'Cuándo comer sin reserva', 'Vuelve al hotel después de cenar', 'Comida, depósito y devolución', 'La lluvia no anula las condiciones', 'Reservas con tarjeta extranjera y fallos de pago'],
  },
  'sim-esim-apps': {
    en: ['Choose data, calls and device compatibility', 'What a data-only eSIM cannot do', 'Keep return details offline', 'SIM prices and optional call costs', 'Prepare for unreliable Wi-Fi', 'No data? Check these before deleting an eSIM'],
    ko: ['데이터·통화·기기 호환성으로 선택', '데이터 전용 eSIM의 한계', '귀환 정보를 오프라인으로 저장', 'SIM 요금·추가 통화 비용', 'Wi-Fi가 없을 때를 대비', '연결 실패 시 eSIM 삭제 전 확인'],
    ja: ['データ・通話・端末対応で選ぶ', 'データ専用eSIMでできないこと', '帰路の情報をオフライン保存', 'SIM料金と追加の通話費', 'Wi-Fiが使えない場合に備える', '通信できないとき、eSIM削除前の確認'],
    zh: ['按流量、通话和设备兼容性选择', '纯流量eSIM的限制', '离线保存返程信息', 'SIM价格与额外通话费', '提前应对Wi-Fi不可用', '无网络时，删除eSIM前先检查'],
    es: ['Elige datos, llamadas y compatibilidad', 'Lo que una eSIM de datos no ofrece', 'Guarda la vuelta sin conexión', 'Precios de SIM y llamadas adicionales', 'Prepárate para quedarte sin Wi-Fi', 'Sin datos: comprueba antes de borrar la eSIM'],
  },
  'how-to-plan-kdrama-trip': {
    en: ['Choose one visitable screen connection', 'Drop private or impractical stops', 'Plan both ends of your day', 'A Seoul day budget with clear exclusions', 'Replace the exposed stop, not the whole day', 'Why fewer stops can make a better trip'],
    ko: ['실제로 방문 가능한 작품 연결 한 곳', '사유지·무리한 이동은 제외', '출발과 귀환을 함께 계획', '서울 하루 예산과 제외 비용', '야외 구간만 가까운 대안으로 교체', '장소 수보다 하루의 완성도'],
    ja: ['訪問できる作品ゆかりの場所を一つ', '私有地や無理な移動は外す', '一日の出発と帰着を計画', 'ソウル一日の予算と対象外費用', '屋外区間だけ近くの代案へ', '訪問先を絞ると旅が充実する理由'],
    zh: ['选择一处可实际到访的作品关联地', '排除私人场所和不现实的行程', '一起规划出发与返程', '首尔一日预算及未包含费用', '只替换户外路段，不推翻整天', '为什么少去几处反而更充实'],
    es: ['Elige un lugar vinculado que puedas visitar', 'Descarta lugares privados o inviables', 'Planifica la ida y la vuelta', 'Presupuesto de un día en Seúl y exclusiones', 'Sustituye la parada expuesta, no todo el día', 'Por qué menos paradas pueden aportar más'],
  },
  'best-time-to-visit-korea': {
    en: ['Choose a season for your outdoor plans', 'Blossoms and snow are not guaranteed', 'Keep island and mountain returns flexible', 'Weather alternatives and their extra cost', 'Season-by-season changes and an indoor option', 'Forecasts are not operating guarantees'],
    ko: ['원하는 야외 활동에 맞는 계절', '벚꽃·단풍·눈을 확약할 수 없는 이유', '섬·산 일정의 귀환 여유', '날씨 대안과 추가 비용 계산', '계절별 일정 변경·실내 대안', '기상 정보와 운영 공지는 별도'],
    ja: ['屋外で何をしたいかで季節を選ぶ', '桜・紅葉・雪は確約できない', '島や山からの帰路には余裕を', '天候の代案と追加費用', '季節ごとの変更と屋内の代案', '天気情報と営業状況は別'],
    zh: ['按户外活动选择季节', '樱花、红叶和雪景无法保证', '为岛屿和山区返程留余地', '天气备选方案与额外费用', '各季节调整与室内备选', '天气信息不等于运营保证'],
    es: ['Elige estación según tus planes al aire libre', 'Flores, follaje y nieve no están garantizados', 'Deja margen para volver de islas y montañas', 'Alternativas por el tiempo y su coste', 'Cambios por estación y una opción cubierta', 'El pronóstico no garantiza la apertura'],
  },
};

export function coreGuideHeadings(slug: string, locale: Locale) {
  const headings = HEADINGS[slug]?.[locale === 'zh-hant' ? 'zh' : locale];
  if (!headings) return undefined;
  return Object.fromEntries(KEYS.map((key, index) => [key, locale === 'zh-hant' ? taiwanCopy(headings[index]) : headings[index]])) as Record<typeof KEYS[number], string>;
}
