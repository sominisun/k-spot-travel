import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from "@/i18n/config";
import type { Article } from "@/lib/types";
import translations from "./l10n/guide-decisions.json";
import { coreGuideHeadings } from "./core-guide-headings";

type DecisionCopy = { title: string; intro: string; fit: string; skip: string; return: string; budget: string; weather: string; detail: string; steps: string[]; headings?: Record<'fit' | 'skip' | 'return' | 'budget' | 'weather' | 'detail', string> };
const COPY: Record<Locale, Record<string, DecisionCopy>> = translations;
export const GUIDE_DECISION_LABELS = {
  en: { fit: "Choose this when", skip: "Leave it out when", return: "Plan the way back first", budget: "Build the full budget", weather: "If the weather changes", detail: "What the evidence does—and does not—support", steps: "Your next three steps", sources: "Check the facts before leaving", note: "K-SPOT editorial choices and food/time allowances are planning advice, not field measurements or supplier quotes. Sources support the linked facts; check live availability and prices for your date.", checked: "Sources reviewed" },
  ko: { fit: "이럴 때 선택하세요", skip: "이럴 때는 빼세요", return: "돌아오는 방법부터 정하세요", budget: "하루 비용을 계산하세요", weather: "날씨가 바뀌면", detail: "근거로 확인한 범위와 한계", steps: "다음 행동 세 가지", sources: "출발 전 확인할 근거", note: "K-SPOT의 선택 제안과 식비·시간 여유분은 편집상 계획 기준이며, 현장 실측이나 업체 견적이 아닙니다. 출처는 해당 사실의 근거입니다. 방문일의 운영 여부와 최종 요금은 다시 확인하세요.", checked: "출처 검토일" },
  ja: { fit: "こんな場合に選ぶ", skip: "こんな場合は外す", return: "先に帰り方を決める", budget: "一日の総予算を組む", weather: "天候が変わったら", detail: "根拠で確認できる範囲と限界", steps: "次にすること3つ", sources: "出発前に確認する出典", note: "K-SPOTの選択提案と食費・時間の余裕は編集上の目安で、現地実測や業者の見積もりではありません。出典は該当する事実の根拠です。訪問日の営業状況と最終料金を確認してください。", checked: "出典確認日" },
  zh: { fit: "适合这样选择", skip: "这些情况建议跳过", return: "先确定返程", budget: "算清全天费用", weather: "天气有变时", detail: "证据支持的范围与限制", steps: "接下来的三个步骤", sources: "出发前核查来源", note: "K-SPOT的选择建议及餐费、时间余量是编辑规划参考，并非实地测量或商家报价。来源用于支持相应事实；请再次确认到访当天的开放情况与最终价格。", checked: "来源核查日期" }, "zh-hant": taiwanCopy({ fit: "适合这样选择", skip: "这些情况建议跳过", return: "先确定返程", budget: "算清全天费用", weather: "天气有变时", detail: "证据支持的范围与限制", steps: "接下来的三个步骤", sources: "出发前核查来源", note: "K-SPOT的选择建议及餐费、时间余量是编辑规划参考，并非实地测量或商家报价。来源用于支持相应事实；请再次确认到访当天的开放情况与最终价格。", checked: "来源核查日期" }),
  es: { fit: "Elígelo si", skip: "Déjalo fuera si", return: "Planifica primero la vuelta", budget: "Calcula el presupuesto completo", weather: "Si cambia el tiempo", detail: "Qué respalda la evidencia y qué no", steps: "Tus próximos tres pasos", sources: "Comprueba los datos antes de salir", note: "Las recomendaciones y márgenes de comida y tiempo de K-SPOT son criterios editoriales, no mediciones sobre el terreno ni presupuestos de proveedores. Las fuentes respaldan los datos indicados; confirma disponibilidad y precios para tu fecha.", checked: "Fuentes revisadas" },
} satisfies Record<Locale, Record<string, string>>;

const SOURCES = {
  arexFare: {"publisher": "AREX", "url": "https://www.airportrailroad.com/train/normal/fare", "labels": ["All-stop fares and single-ticket deposit", "일반열차 요금·1회권 보증금", "一般列車運賃と1回券保証金", "普通列车票价与单程票押金", "Tarifas y depósito del billete sencillo"]},
  climateCard: {"publisher": "Seoul Metropolitan Government", "url": "https://english.seoul.go.kr/policy/transportation/climate-card/", "labels": ["Short-term passes, start date and airport exclusions", "단기권 가격·시작일·공항 제외 조건", "短期券料金・開始日・空港の対象条件", "短期券价格、起算日与机场限制", "Abonos cortos, inicio y límites del aeropuerto"]},
  lgSim: {"publisher": "LG U+", "url": "https://www.lguplus.com/korea-sim/eng/pc/product/simcard?tab=data-voice", "labels": ["Published SIM prices and voice/identity conditions", "SIM 게시 요금·음성·본인인증 조건", "SIM掲載料金・音声・本人認証条件", "SIM公开价格、语音与身份条件", "Precios SIM y condiciones de voz e identidad"]},
  craft: {"publisher": "Seoul Museum of Craft Art", "url": "https://craftmuseum.seoul.go.kr/preview/visit", "labels": ["Admission, closures and last entry", "관람료·휴관·입장 마감", "入場料・休館・最終入場", "门票、闭馆与最后入场", "Entrada, cierres y último acceso"]},
  trid: {"publisher": "Trid / CATCHTABLE Global", "url": "https://www.catchtable.net/shop/trid", "labels": ["Trid branch menu and reservation conditions", "Trid 지점 메뉴·예약 조건", "Tridの店舗メニュー・予約条件", "Trid分店菜单与预约条件", "Menú de Trid y condiciones de reserva"]},

  spa: {"publisher": "Shinsegae", "url": "https://www.shinsegae.com/store/entertainment/centum-spaland.do?storeCd=SC00008", "labels": ["Spa Land usage rules", "스파랜드 이용 규정", "スパランド利用規則", "Spa Land使用规则", "Normas de Spa Land"]},
  concert: {"publisher": "NOL World", "url": "https://world.nol.com/ticket/places/25001039/products/25012729", "labels": ["Past concert notice: identity and entry example", "과거 공연 공지: 본인 확인·입장 사례", "過去の公演案内：本人確認と入場の例", "历史演出公告：身份与入场示例", "Aviso pasado: ejemplo de identificación y acceso"]},
  climate: {"publisher": "Korea Meteorological Administration", "url": "https://www.weather.go.kr/w/climate/statistics/korea.do", "labels": ["Seasonal climate patterns", "계절별 기후 특성", "季節別の気候傾向", "季节气候特征", "Patrones climáticos estacionales"]},
  liquids: {"publisher": "Incheon International Airport", "url": "https://www.airport.kr/ap_en/1433/subview.do", "labels": ["International baggage restrictions", "국제선 수하물 제한", "国際線手荷物の制限", "国际线行李限制", "Restricciones de equipaje internacional"]},
  diet: {"publisher": "Korea Tourism Organization", "url": "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140732", "labels": ["Ingredients and vegetarian ordering", "재료·채식 주문 확인", "材料と菜食の注文", "食材与素食点单", "Ingredientes y pedidos vegetarianos"]},
  catchtable: {"publisher": "Korea Tourism Organization", "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=1590988", "labels": ["Global reservations and deposits", "Global 예약·예약금 안내", "Globalの予約と予約金", "Global预约与订金", "Reservas Global y depósitos"]},
  refund: {"publisher": "Korea Tourism Organization", "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=489&vcontsId=248768", "labels": ["Tax-refund eligibility and procedures", "환급 자격·절차", "税還付の資格と手順", "退税资格与流程", "Requisitos y proceso de devolución fiscal"]},
  airportRefund: {"publisher": "Incheon International Airport", "url": "https://www.airport.kr/ap_en/1425/subview.do", "labels": ["Airport refund and inspection process", "공항 환급·물품 확인 절차", "空港での還付・商品確認", "机场退税与验货流程", "Devolución e inspección en aeropuerto"]},
  kt: {"publisher": "KT", "url": "https://m.roaming.kt.com/eng/sim/cf/ext", "labels": ["SIM services and identity conditions", "SIM 서비스·신원 확인 조건", "SIMと本人確認条件", "SIM服务与身份条件", "SIM y condiciones de identificación"]},
  transport: {"publisher": "Korea Tourism Organization", "url": "https://english.visitkorea.or.kr/public/contents/travel/KoreaTransportationGuide_enu.pdf", "labels": ["2026 transport and payment guide (PDF)", "2026 교통·결제 안내 (PDF)", "2026交通・決済案内（PDF）", "2026交通与支付指南（PDF）", "Guía de transporte y pagos 2026 (PDF)"]},
  arex: {"publisher": "AREX", "url": "https://www.arex.or.kr/", "labels": ["Current airport-rail services and tickets", "현재 공항철도 운행·승차권", "最新の空港鉄道運行と乗車券", "当前机场铁路运营与车票", "Servicios y billetes actuales de AREX"]},

  palace: { publisher: "Korea Heritage Service", url: "https://royal.khs.go.kr/ROYAL/contents/R703000000.do", labels: ["Gyeongbokgung admission", "경복궁 관람료", "景福宮の入場料", "景福宫门票", "Entrada a Gyeongbokgung"] },
  hanbok: { publisher: "Korea Heritage Service", url: "https://royal.khs.go.kr/ENG/contents/E701000000.do", labels: ["Hanbok free-entry conditions", "한복 무료입장 조건", "韓服の無料入場条件", "韩服免票条件", "Condiciones de entrada gratuita con hanbok"] },
  dmz: { publisher: "Paju City", url: "https://tour.paju.go.kr/user/tour/place/BD_tourPlaceInfoView.do?cntntsSn=374&menuCode=1&q_gubunCode=1004", labels: ["Closures, identification and restricted access", "휴관·신분증·출입 제한", "休業・身分証・入場制限", "休息日、证件与出入限制", "Cierres, identificación y acceso restringido"] },
  subway: { publisher: "Seoul Metropolitan Government", url: "https://english.seoul.go.kr/policy/transportation/modes-of-transport/subway/", labels: ["Subway base fare and distance surcharges", "지하철 기본요금·거리 추가요금", "地下鉄基本運賃・距離加算", "地铁基本票价与里程附加费", "Tarifa base y suplementos por distancia"] },
  hangang: { publisher: "Seoul Hangang", url: "https://hangang.seoul.go.kr/www/eventMng/detail.do?evntSn=454&mid=538&srchType=list", labels: ["Example: 5 September 2026 event access restrictions (not today's schedule)", "사례: 2026년 9월 5일 행사 통제 (오늘의 운영표 아님)", "事例：2026年9月5日のイベント規制（本日の予定ではありません）", "示例：2026年9月5日活动管制（非当天安排）", "Ejemplo: restricciones del 5 de septiembre de 2026 (no es el horario de hoy)"] },
  tunnel: { publisher: "Korea Tourism Organization", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=175321", labels: ["Hanbyeok Tunnel: filming connection and access", "한벽터널 촬영 근거·방문 정보", "ハンビョクトンネル：撮影根拠と訪問情報", "寒碧隧道：取景证据与访问信息", "Túnel Hanbyeok: rodaje y acceso"] },
  rail: { publisher: "KORAIL", url: "https://www.korail.com/ticket/main", labels: ["Live rail tickets and return availability", "실시간 열차 요금·귀환편 조회", "列車料金・帰りの空席確認", "实时列车票价与返程余票", "Billetes y disponibilidad de vuelta"] },
  hocheon: { publisher: "Busan Tourism Organization", url: "https://www.visitbusan.net/index.do?lang_cd=en&menuCd=DOM_000000301001001000&uc_seq=358", labels: ["Hocheon public viewpoint, private rooftop and bus access", "호천 공공 전망 공간·사유 옥상 구분·버스 접근", "ホチョンの公共展望所・私有屋上の区別とバス", "虎川公共观景区、私人屋顶及巴士交通", "Mirador público, azotea privada y autobús a Hocheon"] },
  bukchon: { publisher: "Seoul Tourism Organization", url: "https://english.visitseoul.net/attractions/Bukchon-Hanok-Village/ENP000261", labels: ["Bukchon residential visiting restrictions", "북촌 주거지 방문 제한", "北村住宅地の訪問制限", "北村住宅区访问限制", "Restricciones de visita en Bukchon"] },
  palaceHours: { publisher: "Korea Heritage Service", url: "https://royal.khs.go.kr/ROYAL/contents/R702000000.do", labels: ["Palace opening hours and closing days", "궁궐 관람시간·정기휴일", "宮殿の観覧時間・定休日", "宫殿开放时间与休息日", "Horarios y días de cierre de los palacios"] },
  hanbokRule: { publisher: "Korea Heritage Service", url: "https://royal.khs.go.kr/ROYAL/contents/R705000000.do", labels: ["Hanbok free-admission guideline", "한복 무료관람 가이드라인", "韓服無料観覧ガイドライン", "韩服免费参观准则", "Directrices de entrada gratuita con hanbok"] },
  guard: { publisher: "Korea Heritage Agency", url: "https://www.kh.or.kr/cms/content/view/221", labels: ["Royal guard ceremony times", "수문장 교대의식 시간", "守門将交代儀式の時間", "守门将换岗仪式时间", "Horarios del cambio de guardia"] },
  bukchonZone: { publisher: "Jongno-gu Office", url: "https://culture.jongno.go.kr/media/ko/conts/111/web.do", labels: ["Bukchon red zone: hours, fine and exceptions", "북촌 레드존 제한시간·과태료·예외", "北村レッドゾーン：制限時間・過料・例外", "北村红色区域：限制时间、罚款与例外", "Zona roja de Bukchon: horario, multa y excepciones"] },
  dmzFare: { publisher: "Paju City", url: "https://dmz.paju.go.kr:8443/Home/H20000/H20200/html", labels: ["DMZ Peace Tour fares", "DMZ 평화관광 요금", "DMZ平和観光の料金", "DMZ和平观光票价", "Tarifas del DMZ Peace Tour"] },
  dmzNotice: { publisher: "Paju City", url: "https://dmz.paju.go.kr:8443/Home/H30000/H30100/boardView?board_key=520", labels: ["Notice: booking pause and 2027 fare change", "공지: 예약 중단 기간·2027년 요금 변경", "告知：予約停止期間と2027年の料金変更", "公告：预约暂停期间与2027年票价调整", "Aviso: pausa de reservas y cambio de tarifas en 2027"] },
  dmzGondola: { publisher: "Paju DMZ Gondola", url: "https://www.dmzgondola.com/utilize/charge.html", labels: ["Imjingak Peace Gondola fares", "임진각 평화곤돌라 요금", "臨津閣平和ゴンドラの料金", "临津阁和平缆车票价", "Tarifas de la góndola de Imjingak"] },
  panmun: { publisher: "Ministry of Unification", url: "https://www.panmuntour.go.kr/web/comn/main/main.do", labels: ["Panmunjom tour suspension notice", "판문점 견학 중단 안내", "板門店見学の中断案内", "板门店参观暂停公告", "Aviso de suspensión de visitas a Panmunjom"] },
  hangangTent: { publisher: "Seoul Hangang", url: "https://hangang.seoul.go.kr/www/bbsPost/17/632/detail.do?mid=604", labels: ["Shade-tent season, hours and rules", "그늘막 허용 기간·시간·규격", "日よけテントの許可期間・時間・規格", "遮阳帐篷的允许期间、时间与规格", "Temporada, horario y normas de las tiendas de sombra"] },
  hangangDelivery: { publisher: "Seoul Hangang", url: "https://hangang.seoul.go.kr/www/bbsPost/17/665/detail.do?mid=604", labels: ["Delivery zones in the Han River parks", "한강공원 배달존 위치", "漢江公園のデリバリーゾーン", "汉江公园外卖取餐区", "Zonas de entrega en los parques del río Han"] },
  hangangFountain: { publisher: "Seoul Hangang", url: "https://hangang.seoul.go.kr/www/contents/856.do?mid=849", labels: ["Banpo Moonlight Rainbow Fountain schedule", "반포 달빛무지개분수 운영 시간", "盤浦月光レインボー噴水の運営時間", "盘浦月光彩虹喷泉运行时间", "Horario de la fuente arcoíris de Banpo"] },
  ttareungi: { publisher: "Seoul Bike Ttareungi", url: "https://www.bikeseoul.com/info/infoReg.do", labels: ["Ttareungi day-pass prices and payment", "따릉이 일일권 요금·결제", "タルンイ1日券の料金と決済", "首尔公共自行车日票价格与支付", "Precios y pago del pase diario de Ttareungi"] },
  jeonjuRail: { publisher: "Jeonju City", url: "https://tour.jeonju.go.kr/index.jeonju?menuCd=DOM_000000106012001000", labels: ["Trains from Seoul to Jeonju", "서울에서 전주까지 열차 안내", "ソウルから全州への列車案内", "首尔到全州的列车说明", "Trenes de Seúl a Jeonju"] },
  jeonjuVillage: { publisher: "Jeonju Hanok Village", url: "https://hanok.jeonju.go.kr/contents/place", labels: ["Gyeonggijeon and Jeondong Cathedral: hours and admission", "경기전·전동성당 관람시간·관람료", "慶基殿・殿洞聖堂の観覧時間と入場料", "庆基殿与殿洞圣堂的开放时间和门票", "Gyeonggijeon y catedral de Jeondong: horarios y entrada"] },
  jeonjuBus: { publisher: "Jeonju City", url: "https://tour.jeonju.go.kr/index.jeonju?menuCd=DOM_000000106012002000", labels: ["City bus transfers and taxi base fare", "시내버스 환승·택시 기본요금", "市内バスの乗り換えとタクシー基本料金", "市内公交换乘与出租车起步价", "Transbordos de autobús y bajada de bandera del taxi"] },
  jeonjuLockers: { publisher: "Jeonju City", url: "https://tour.jeonju.go.kr/index.jeonju?menuCd=DOM_000000106004000000", labels: ["Tourist information centres and lockers", "관광안내소·물품보관함", "観光案内所とロッカー", "旅游咨询处与储物柜", "Centros de información y taquillas"] },
  busanjin: { publisher: "Busanjin-gu Office", url: "https://www.busanjin.go.kr/index.busanjin?menuCd=DOM_000001001004006000", labels: ["Namil Bar replica: address, hours and bus", "남일바 재현 세트 위치·운영시간·버스", "ナミルバー再現セットの場所・時間・バス", "南日酒吧重建布景：地址、时间与公交", "Réplica del Namil Bar: dirección, horario y autobús"] },
  busanMetro: { publisher: "Busan Transportation Corporation", url: "https://www.humetro.busan.kr/homepage/default/page/subLocation.do?menu_no=1001010501", labels: ["Busan metro fares by zone", "부산 도시철도 구간별 요금", "釜山都市鉄道の区間別運賃", "釜山地铁分段票价", "Tarifas del metro de Busan por zonas"] },
  blueline: { publisher: "Haeundae Blueline Park", url: "https://www.bluelinepark.com/fare.do", labels: ["Beach Train and Sky Capsule fares", "해변열차·스카이캡슐 요금", "海辺列車・スカイカプセルの料金", "海滨列车与天空胶囊票价", "Tarifas del Beach Train y la Sky Capsule"] },
  gamcheon: { publisher: "Busan Tourism Organization", url: "https://www.visitbusan.net/en/index.do?menuCd=DOM_000000301001001000&uc_seq=365&lang_cd=en", labels: ["Gamcheon Culture Village: hours, access and visitor rules", "감천문화마을 방문 시간·교통·방문 수칙", "甘川文化村の訪問時間・交通・マナー", "甘川文化村：参观时间、交通与游客守则", "Gamcheon: horario, acceso y normas de visita"] },
  nTower: { publisher: "N Seoul Tower", url: "https://www.nseoultower.co.kr/visit/use.asp", labels: ["Observatory hours and last entry", "전망대 운영시간·입장 마감", "展望台の営業時間と最終入場", "观景台开放时间与最后入场", "Horario del mirador y último acceso"] },
  cableCar: { publisher: "Namsan Cable Car", url: "https://www.namsancablecar.com/usage.html", labels: ["Cable car fares, hours and on-site payment", "케이블카 요금·운영시간·현장 결제", "ケーブルカーの料金・営業時間・現地決済", "缆车票价、时间与现场购票", "Tarifas, horario y pago en taquilla del teleférico"] },
  owlBus: { publisher: "Seoul Metropolitan Government", url: "https://news.seoul.go.kr/traffic/archives/27974", labels: ["Owl Bus routes, hours and fare", "올빼미버스 노선·운행시간·요금", "深夜バスの路線・運行時間・運賃", "猫头鹰巴士线路、时间与票价", "Líneas, horario y tarifa del Owl Bus"] },
  taxi: { publisher: "Seoul Metropolitan Government", url: "https://news.seoul.go.kr/traffic/archives/1659", labels: ["Taxi base fare and late-night surcharges", "택시 기본요금·심야 할증", "タクシー基本料金と深夜割増", "出租车起步价与深夜加价", "Bajada de bandera y recargos nocturnos del taxi"] },
  cheonggye: { publisher: "Seoul Metropolitan Government", url: "https://culture.seoul.go.kr/night/sub/viewSpot/view.do?viewId=30", labels: ["Cheonggyecheon: 24-hour access and rain closure", "청계천 24시간 개방·우천 시 통제", "清渓川：24時間開放と雨天時の規制", "清溪川：24小时开放与雨天封闭", "Cheonggyecheon: acceso 24 horas y cierre por lluvia"] },
  seoulLight: { publisher: "Seoul Metropolitan Government", url: "https://culture.seoul.go.kr/culture/culture/cultureEvent/view.do?cultcode=160365&menuNo=200009", labels: ["Seoul Light DDP winter 2026 dates and hours", "서울라이트 DDP 2026 겨울 일정·시간", "ソウルライトDDP 2026冬の日程と時間", "首尔之光DDP 2026冬季日期与时间", "Fechas y horario de Seoul Light DDP, invierno de 2026"] },
  arexExpress: { publisher: "AREX", url: "https://www.airportrailroad.com/train/express/introduce", labels: ["Express train fare, journey time and ticketing", "직통열차 요금·소요시간·승차권", "直通列車の運賃・所要時間・乗車券", "直达列车票价、时间与购票", "Tarifa, duración y billetes del tren exprés"] },
  limo6015: { publisher: "Airport Limousine", url: "https://airportlimousine.co.kr/en/sub/sub01_01_13.php", labels: ["Airport bus 6015 to Myeongdong: fare and stops", "공항버스 6015 명동 요금·정류장", "空港バス6015明洞行き：運賃と停留所", "机场巴士6015明洞线：票价与站点", "Autobús 6015 a Myeongdong: tarifa y paradas"] },
  limo6103: { publisher: "Korea City Air Terminal", url: "https://www.calt.co.kr/limousine/04.php", labels: ["Airport bus 6103 to COEX: fare and journey time", "공항버스 6103 코엑스 요금·소요시간", "空港バス6103 COEX行き：運賃と所要時間", "机场巴士6103 COEX线：票价与时间", "Autobús 6103 a COEX: tarifa y duración"] },
  lodging: { publisher: "Seoul Metropolitan Government", url: "https://news.seoul.go.kr/safe/archives/513473", labels: ["Unregistered lodging in officetels and apartments", "오피스텔·아파트 무신고 숙박업 단속", "オフィステル・アパートの無届宿泊業", "商住楼与公寓的无申报住宿业", "Alojamientos sin registro en officetel y apartamentos"] },
  tipping: { publisher: "Seoul Tourism Organization", url: "https://english.visitseoul.net/money", labels: ["Tipping and service charges", "팁·봉사료 안내", "チップとサービス料", "小费与服务费", "Propinas y cargos por servicio"] },
  pinkSeat: { publisher: "Seoul Metropolitan Government", url: "https://news.seoul.go.kr/traffic/archives/27958", labels: ["Subway seats for pregnant passengers", "지하철 임산부 배려석", "地下鉄の妊婦配慮席", "地铁孕妇关爱座位", "Asientos del metro para embarazadas"] },
  busFood: { publisher: "Seoul Metropolitan Government", url: "https://english.seoul.go.kr/seoul-citys-specified-provisions-foods-prohibited-carry/", labels: ["Food and drinks not allowed on city buses", "시내버스 반입 금지 음식물", "市内バスに持ち込めない飲食物", "禁止带上市内公交的食物饮料", "Comida y bebida no permitidas en autobuses urbanos"] },
  smoking: { publisher: "Ministry of Health and Welfare", url: "https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1490975&mid=a10503010100&nPage=1&tag=", labels: ["No-smoking areas apply to e-cigarettes", "금연구역 전자담배 사용 금지", "禁煙区域は電子たばこも対象", "禁烟区同样适用于电子烟", "Las zonas sin humo incluyen los cigarrillos electrónicos"] },
  palacePhoto: { publisher: "Korea Heritage Service", url: "https://royal.khs.go.kr/ROYAL/contents/R603010000.do", labels: ["Palace filming permits and personal shooting", "궁궐 촬영 허가·개인 촬영 범위", "宮殿の撮影許可と個人撮影の範囲", "宫殿拍摄许可与个人拍摄范围", "Permisos de rodaje en palacios y uso personal"] },
  droneZone: { publisher: "Ministry of Land, Infrastructure and Transport", url: "https://drone.onestop.go.kr/board/notice/read?id=136", labels: ["Flying near the P-73 prohibited zone", "P-73 비행금지구역 인근 비행 안내", "P-73飛行禁止区域付近の飛行案内", "P-73禁飞区附近飞行说明", "Vuelos cerca de la zona prohibida P-73"] },
  illicit: { publisher: "Korea Law Information Center", url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%84%B1%ED%8F%AD%EB%A0%A5%EB%B2%94%EC%A3%84%EC%9D%98%EC%B2%98%EB%B2%8C%EB%93%B1%EC%97%90%EA%B4%80%ED%95%9C%ED%8A%B9%EB%A1%80%EB%B2%95", labels: ["Sexual Violence Punishment Act, Article 14", "성폭력처벌법 제14조", "性暴力処罰法第14条", "《性暴力处罚法》第14条", "Ley de Castigo de la Violencia Sexual, artículo 14"] },
  museum: { publisher: "National Museum of Korea", url: "https://www.museum.go.kr/ENG/contents/E0101010000.do", labels: ["Museum photography rules", "박물관 촬영 규정", "博物館の撮影ルール", "博物馆拍摄规定", "Normas de fotografía del museo"] },
};
type SourceId = keyof typeof SOURCES;
const SOURCE_IDS: Record<string, SourceId[]> = {
  "jjimjilbang-first-timer": ["spa"],
  "kpop-concert-tickets": ["concert", "subway"],
  "best-time-to-visit-korea": ["climate", "craft", "subway"],
  "filming-location-photo-etiquette": ["palacePhoto", "droneZone", "illicit", "museum", "bukchonZone", "gamcheon"],
  "kbeauty-shopping-seoul": ["liquids", "refund"],
  "kdrama-food-bucket-list": ["diet", "catchtable"],
  "korea-travel-etiquette": ["pinkSeat", "busFood", "bukchonZone", "tipping", "smoking"],
  "booking-restaurants-catchtable": ["catchtable", "trid"],
  "money-cards-tax-refund": ["refund", "airportRefund"],
  "sim-esim-apps": ["lgSim"],
  "tmoney-and-subway": ["subway", "climateCard", "transport"],
  "airport-to-seoul": ["arexFare", "arex", "climateCard", "transport"],

  "hanbok-rental-palace-day": ["palaceHours", "palace", "hanbokRule", "guard", "bukchonZone"],
  "dmz-tour-guide": ["dmzFare", "dmzNotice", "dmzGondola", "panmun", "dmz"],
  "han-river-picnic": ["hangangTent", "hangangDelivery", "hangangFountain", "ttareungi", "subway"],
  "jeonju-hanok-day-trip": ["tunnel", "jeonjuRail", "jeonjuVillage", "jeonjuBus", "jeonjuLockers", "rail"],
  "busan-set-jetting": ["hocheon", "busanjin", "busanMetro", "blueline", "gamcheon", "rail"],
  "seoul-after-dark": ["palaceHours", "nTower", "cableCar", "owlBus", "taxi", "cheonggye", "seoulLight", "subway"],
  "how-to-plan-kdrama-trip": ["tunnel", "hocheon", "rail", "craft", "subway"],
  "seoul-neighborhoods-for-fans": ["arexFare", "arexExpress", "limo6015", "limo6103", "lodging", "subway", "bukchonZone"],
};
const NEXT_LINKS: Record<string, { href: string; labels: string[] }[]> = {
  "jjimjilbang-first-timer": [{ href: "/guide/busan-set-jetting", labels: ["Fit the rest stop into a Busan day", "부산 하루 동선에 휴식 연결", "釜山の一日に休憩を組み込む", "把休息放进釜山一天路线", "Encajar el descanso en un día de Busan"] }],
  "kpop-concert-tickets": [{"href": "/guide/tmoney-and-subway", "labels": ["T-money and the subway: plan the final connection", "T-money·지하철: 마지막 환승까지 계획", "T-moneyと地下鉄：最後の乗換まで計画", "T-money与地铁：计划到最后一段换乘", "T-money y metro: planifica la última conexión"]}],
  "best-time-to-visit-korea": [{"href": "/guide/how-to-plan-kdrama-trip", "labels": ["Plan a Screen-Inspired Korea Day You Can Actually Finish", "끝까지 다녀올 수 있는 작품 여행 하루 만들기", "最後まで無理なく回れる韓国ドラマ旅の一日", "规划真正能走完的韩剧主题一日行程", "Planear un día de viaje inspirado en pantalla que puedas completar"]}],
  "filming-location-photo-etiquette": [{"href": "/guide/korea-travel-etiquette", "labels": ["Travel etiquette that keeps your day working", "한국 여행 예절: 생활 공간을 지키며 하루 이어가기", "韓国旅行のマナー：暮らしを守りながら一日を続ける", "旅行礼仪：尊重日常生活，让行程顺利", "Etiqueta para que el día funcione"]}],
  "kbeauty-shopping-seoul": [{"href": "/guide/money-cards-tax-refund", "labels": ["Cards, cash and refunds: protect the day’s usable budget", "카드·현금·환급: 실제 쓸 수 있는 예산 지키기", "カード・現金・還付：使える予算を守る", "卡、现金和退税：保住真正可用的预算", "Tarjetas, efectivo y devoluciones: conserva presupuesto útil"]}],
  "kdrama-food-bucket-list": [{ href: "/food/myeongdong-kyoja", labels: ["Myeongdong Kyoja: main branch and queue", "명동교자: 본점·대기 조건", "明洞餃子：本店と待ち方", "明洞饺子：总店与排队条件", "Myeongdong Kyoja: sucursal principal y cola"] }, { href: "/food/tian-mi-mi", labels: ["Tianmimi Hongdae: dishes and booking", "티엔미미 홍대: 메뉴·예약", "ティエンミミ弘大：料理と予約", "甜蜜蜜弘大：菜品与预约", "Tianmimi Hongdae: platos y reserva"] }, {"href": "/guide/booking-restaurants-catchtable", "labels": ["Restaurant reservations: check the whole commitment", "식당 예약: 식사 전체 조건 확인하기", "レストラン予約：食事全体の条件を確認", "餐馆预约：确认整顿饭的承诺", "Reservar restaurante: comprueba el compromiso completo"]}],
  "korea-travel-etiquette": [{"href": "/guide/filming-location-photo-etiquette", "labels": ["Get the scene without disrupting the place", "촬영지 사진: 장소를 방해하지 않고 장면 남기기", "撮影地の写真：場所の暮らしを妨げずに残す", "取景地拍照：留住画面，不打扰生活", "Fotografía el escenario sin alterar el lugar"]}],
  "booking-restaurants-catchtable": [{ href: "/food/trid-seoul", labels: ["Trid: branch, menu and booking fallback", "Trid: 지점·메뉴·예약 대안", "Trid：店舗・メニュー・予約の代案", "Trid：分店、菜单与预约备选", "Trid: sucursal, menú y alternativa"] }, {"href": "/guide/kdrama-food-bucket-list", "labels": ["Turn a drama-food wish list into one workable meal", "드라마 음식 목록을 실제 한 끼로 바꾸기", "ドラマの食べたいリストを実際の一食に", "把韩剧美食愿望变成可完成的一餐", "De la comida de un drama a una comida viable"]}],
  "money-cards-tax-refund": [{"href": "/guide/airport-to-seoul", "labels": ["Airport to Seoul: choose by your hotel, not the train name", "공항에서 서울: 열차 이름보다 숙소 기준으로 선택", "空港からソウル：列車名より宿の場所で選ぶ", "机场到首尔：按酒店位置，而非列车名称选择", "Del aeropuerto a Seúl: elige por tu hotel"]}],
  "sim-esim-apps": [{"href": "/guide/tmoney-and-subway", "labels": ["T-money and the subway: plan the final connection", "T-money·지하철: 마지막 환승까지 계획", "T-moneyと地下鉄：最後の乗換まで計画", "T-money与地铁：计划到最后一段换乘", "T-money y metro: planifica la última conexión"]}],
  "tmoney-and-subway": [{"href": "/guide/airport-to-seoul", "labels": ["Airport to Seoul: choose by your hotel, not the train name", "공항에서 서울: 열차 이름보다 숙소 기준으로 선택", "空港からソウル：列車名より宿の場所で選ぶ", "机场到首尔：按酒店位置，而非列车名称选择", "Del aeropuerto a Seúl: elige por tu hotel"]}],
  "airport-to-seoul": [{"href": "/guide/sim-esim-apps", "labels": ["SIM or eSIM: choose the connection your day needs", "SIM·eSIM: 하루에 필요한 연결 선택", "SIM・eSIM：一日に必要な接続を選ぶ", "SIM或eSIM：选择当天真正需要的连接", "SIM o eSIM: elige la conexión que necesita tu día"]}],

  "hanbok-rental-palace-day": [{ href: "/spots/bukchon-hanok-village", labels: ["Check Bukchon access separately", "북촌 방문 조건 별도 확인", "北村の訪問条件を別途確認", "另行确认北村访问条件", "Comprobar el acceso a Bukchon"] }],
  "dmz-tour-guide": [{ href: "/guide/how-to-plan-kdrama-trip", labels: ["Plan a flexible Seoul alternative", "유연한 서울 대안 계획", "柔軟なソウルの代案を計画", "规划灵活的首尔备选", "Planear una alternativa flexible en Seúl"] }],
  "han-river-picnic": [{ href: "/guide/seoul-after-dark", labels: ["Compare a city evening instead", "도심 저녁 대안 비교", "街中の夜プランと比較", "比较市区晚间备选", "Comparar una noche en la ciudad"] }],
  "jeonju-hanok-day-trip": [{ href: "/shows/twenty-five-twenty-one", labels: ["Compare the two Jeonju visits", "전주 방문 두 선택지 비교", "全州の2つの訪問を比較", "比较全州两种游览方案", "Comparar las dos visitas a Jeonju"] }],
  "busan-set-jetting": [{ href: "/shows/fight-for-my-way", labels: ["Choose your Hocheon visit", "호천 방문 선택하기", "ホチョン訪問を選ぶ", "选择虎川游览方案", "Elegir tu visita a Hocheon"] }],
  "seoul-after-dark": [{ href: "/spots/deoksugung-stonewall-path", labels: ["Check the palace-wall visit", "궁궐 돌담길 방문 확인", "宮殿の石垣道を確認", "查看宫墙步道访问信息", "Consultar el paseo junto al palacio"] }],
  "how-to-plan-kdrama-trip": [{ href: "/planner", labels: ["Choose with My Korea Lens", "My Korea Lens로 선택", "My Korea Lensで選ぶ", "用My Korea Lens选择", "Elegir con My Korea Lens"] }, { href: "/saved", labels: ["Review your saved places", "저장한 장소 확인", "保存した場所を確認", "查看已保存地点", "Revisar tus lugares guardados"] }],
  "seoul-neighborhoods-for-fans": [{ href: "/guide/airport-to-seoul", labels: ["Compare the airport connection", "공항 연결 비교", "空港アクセスを比較", "比较机场交通", "Comparar la conexión con el aeropuerto"] }],
};
export const CORE_GUIDE_SLUGS: string[] = ["airport-to-seoul", "tmoney-and-subway", "booking-restaurants-catchtable", "sim-esim-apps", "how-to-plan-kdrama-trip", "best-time-to-visit-korea"];
export const PRACTICAL_GUIDE_SLUGS = ["money-cards-tax-refund", "jjimjilbang-first-timer", "kpop-concert-tickets", "kdrama-food-bucket-list", "kbeauty-shopping-seoul"];
export const GUIDE_DECISION_SLUGS = Object.keys(SOURCE_IDS);
const DECEMBER_REVIEW_SLUGS = ["filming-location-photo-etiquette", "korea-travel-etiquette", "hanbok-rental-palace-day", "dmz-tour-guide", "han-river-picnic", "jeonju-hanok-day-trip", "busan-set-jetting", "seoul-after-dark", "seoul-neighborhoods-for-fans"];
export function getGuideDecision(slug: string, locale: Locale) {
  const copy = COPY[locale][slug];
  if (!copy) return undefined;
  const index = ["en", "ko", "ja", "zh", "es"].indexOf(locale === "zh-hant" ? "zh" : locale);
  return { copy, labels: GUIDE_DECISION_LABELS[locale], checkedAt: DECEMBER_REVIEW_SLUGS.includes(slug) ? "2026-12-20" : CORE_GUIDE_SLUGS.includes(slug) || PRACTICAL_GUIDE_SLUGS.includes(slug) ? "2026-10-02" : "2026-09-21", sources: SOURCE_IDS[slug].map(id => ({ id, publisher: SOURCES[id].publisher, url: SOURCES[id].url, title: locale === "zh-hant" ? taiwanCopy(SOURCES[id].labels[index]) : SOURCES[id].labels[index] })) };
}
export function applyGuideDecision(article: Article, locale: Locale): Article {
  const decision = getGuideDecision(article.slug, locale);
  if (!decision) return article;
  const { copy, labels } = decision;
  const headings = copy.headings ?? coreGuideHeadings(article.slug, locale) ?? labels;
  const text = [copy.intro, copy.fit, copy.skip, copy.return, copy.budget, copy.weather, copy.detail, ...copy.steps].join(" ");
  const readMinutes = Math.max(1, Math.ceil(locale === "ja" || (locale === "zh" || locale === "zh-hant") ? text.length / 400 : text.split(/\s+/).length / 180));
  return { ...article, title: copy.title, excerpt: copy.intro, updated: decision.checkedAt, readMinutes, faq: undefined,
    related: NEXT_LINKS[article.slug].map(item => ({ href: item.href, label: locale === "zh-hant" ? taiwanCopy(item.labels[3]) : item.labels[["en", "ko", "ja", "zh", "es"].indexOf(locale)] })),
    sections: [
      ...(["fit", "skip", "return", "budget", "weather", "detail"] as const).map(key => ({ heading: headings[key], paragraphs: copy[key].split('\n\n') })),
      { heading: labels.steps, paragraphs: [], list: copy.steps },
    ],
  };
}
