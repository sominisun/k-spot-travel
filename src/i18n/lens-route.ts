import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from "@/i18n/config";

type RouteCopy = {
  view: string; change: string; explore: string; done: string; title: string; duration: string; area: string; why: string;
  plan: string; places: string; separate: string; optional: string; map: string;
  legend: string; single: string; missing: string; select: string; navigation: string;
  navigationHelp: string; approximate: string; mapFailure: string; story: string; storyHelp: string;
  editionTitle: string; editionHelp: string; editionAsk: string; editionCta: string;
  editionScope: string; editionValue: string; source: string;
};

export const LENS_ROUTE_COPY: Record<Locale, RouteCopy> = {
  en: {
    explore: "Explore map", done: "Done with map",
    change: "Change your choice",
    view: "See the day & map", title: "See how your day fits together.", duration: "TIME", area: "AREA", why: "WHY THIS DAY",
    plan: "Suggested day", places: "Mapped places", separate: "Optional / separate visit", optional: "Show optional places", map: "Day overview map",
    legend: "Numbered lines show the suggested order between mapped places, not roads or live navigation. Optional places are not joined to the main route.",
    single: "One mapped anchor for this choice. Use the visit plan for what to do there and how to leave.",
    missing: "Some flexible stops have no fixed pin. Choose them locally using the plan and current conditions.",
    select: "Show on map", navigation: "Open Naver Map", navigationHelp: "Open the place, choose Directions and set your starting point. Confirm travel mode and time before leaving.",
    approximate: "Approximate area", mapFailure: "Map tiles could not load. The place list and navigation links still work.",
    story: "Why this day belongs to the story", storyHelp: "Screen evidence, cultural context and the moments behind the choice.",
    editionTitle: "Want a full day around this place?", editionHelp: "Old Seoul on Screen includes", editionAsk: "I want to compare a separate full-day route", editionCta: "Compare the route & sample pages · $4.90",
    editionScope: "A separate 09:00–17:00 route, best Tuesday–Saturday, with about 5 km on foot. It does not cover every stop in your current choice.",
    editionValue: "10-page PDF in six languages · timed transfers · Korean address cards · fallback plans. Your current guide, map and saved Lens remain free.", source: "Check operating source",
  },
  ko: {
    explore: "지도 조작하기", done: "지도 조작 마침",
    change: "선택 바꾸기",
    view: "하루 코스와 지도 보기", title: "이 하루가 어떻게 이어지는지 보세요.", duration: "소요 시간", area: "지역", why: "이 하루를 고른 이유",
    plan: "추천 하루 일정", places: "지도에 표시한 장소", separate: "선택 / 별도 방문", optional: "선택 방문 장소 표시", map: "하루 코스 개요 지도",
    legend: "번호와 연결선은 장소 간 추천 순서입니다. 실제 도로 경로나 실시간 길찾기가 아니며, 선택 방문 장소는 기본 코스에 연결하지 않습니다.",
    single: "이 선택은 중심 장소 한 곳을 표시합니다. 방문 순서와 돌아오는 방법은 일정에서 확인하세요.",
    missing: "현장에서 고르는 일부 장소에는 고정 핀이 없습니다. 일정과 당일 상황에 맞춰 선택하세요.",
    select: "지도에서 보기", navigation: "네이버 지도 열기", navigationHelp: "장소를 연 뒤 길찾기를 선택하고 출발지를 지정하세요. 출발 전 이동 수단과 시간을 확인하세요.",
    approximate: "대략적인 지역 위치", mapFailure: "배경 지도를 불러오지 못했습니다. 장소 목록과 길찾기 링크는 이용할 수 있습니다.",
    story: "왜 이 작품에 이 하루인가", storyHelp: "촬영 근거, 한국 문화와 선택 뒤에 있는 장면을 더 알아보세요.",
    editionTitle: "이 장소를 중심으로 하루를 더 보내고 싶나요?", editionHelp: "Old Seoul on Screen에 포함된 장소:", editionAsk: "별도의 하루 코스도 비교할게요", editionCta: "코스와 실제 샘플 비교 · $4.90",
    editionScope: "화~토 기준 09:00~17:00, 약 5km를 걷는 별도 코스입니다. 현재 선택한 장소 전체를 다루는 상품은 아닙니다.",
    editionValue: "6개 언어로 제공되는 10쪽 PDF · 이동 단계 · 한국어 주소 · 대안 일정. 현재 가이드·지도·Lens 저장은 무료로 이용합니다.", source: "운영 정보 출처 확인",
  },
  ja: {
    explore: "地図を操作", done: "地図操作を終了",
    change: "選択を変更",
    view: "一日のルートと地図", title: "一日のつながりを見てみよう。", duration: "所要時間", area: "エリア", why: "この一日を選ぶ理由",
    plan: "一日の提案", places: "地図上の場所", separate: "任意・別の訪問", optional: "任意の場所を表示", map: "一日の概要マップ",
    legend: "番号と線は訪問順の目安です。道路やリアルタイム経路ではありません。任意の場所は基本ルートに接続しません。",
    single: "この選択の中心となる一か所です。訪問の流れと帰り方はプランをご覧ください。",
    missing: "現地で選ぶ場所には固定ピンがない場合があります。当日の状況に合わせて選んでください。",
    select: "地図で見る", navigation: "Naver Mapを開く", navigationHelp: "場所を開き、経路検索と出発地を指定してください。出発前に交通手段と時間を確認しましょう。",
    approximate: "おおよその位置", mapFailure: "背景地図を読み込めませんでした。場所の一覧と地図リンクは利用できます。",
    story: "この作品に、この一日を選ぶ理由", storyHelp: "撮影の根拠、韓国文化、選択の奥にある場面を詳しく。",
    editionTitle: "この場所を中心に丸一日過ごしますか？", editionHelp: "Old Seoul on Screenに含まれる場所：", editionAsk: "別の丸一日ルートも比較する", editionCta: "ルートとサンプルを比較 · $4.90",
    editionScope: "火〜土曜の09:00〜17:00、徒歩約5kmの別ルートです。現在の選択の全スポットを扱う商品ではありません。",
    editionValue: "6言語のPDF10ページ · 乗換案内 · 韓国語住所 · 代替プラン。現在のガイド、地図、Lens保存は無料です。", source: "営業情報の出典",
  },
  zh: {
    explore: "操作地图", done: "结束地图操作",
    change: "更改选择",
    view: "查看一天行程与地图", title: "看看这一天如何串联起来。", duration: "所需时间", area: "地区", why: "推荐这一天的理由",
    plan: "建议行程", places: "地图上的地点", separate: "可选／单独游览", optional: "显示可选地点", map: "一天行程概览地图",
    legend: "编号和连线表示建议游览顺序，并非实际道路或实时导航。可选地点不连接到主行程。",
    single: "此选项标记一个主要地点。请查看访问安排和返程说明。",
    missing: "部分灵活停靠点没有固定坐标，请按当天情况选择。",
    select: "在地图上查看", navigation: "打开Naver地图", navigationHelp: "打开地点后选择路线并设置出发地。出发前确认交通方式和时间。",
    approximate: "大致区域位置", mapFailure: "背景地图加载失败，地点列表与导航链接仍可使用。",
    story: "为什么这部作品适合这样的一天", storyHelp: "了解拍摄依据、韩国文化和选择背后的场景。",
    editionTitle: "想围绕这个地点安排一整天吗？", editionHelp: "Old Seoul on Screen包含：", editionAsk: "比较另一个完整的一天行程", editionCta: "比较路线和样页 · $4.90",
    editionScope: "另一个周二至周六09:00–17:00、步行约5公里的行程，并不涵盖你当前选择的所有地点。",
    editionValue: "提供6种语言版本的10页PDF · 换乘步骤 · 韩文地址 · 备用行程。当前指南、地图和Lens保存仍然免费。", source: "查看运营信息来源",
  }, "zh-hant": taiwanCopy({
    explore: "操作地图", done: "结束地图操作",
    change: "更改选择",
    view: "查看一天行程与地图", title: "看看这一天如何串联起来。", duration: "所需时间", area: "地区", why: "推荐这一天的理由",
    plan: "建议行程", places: "地图上的地点", separate: "可选／单独游览", optional: "显示可选地点", map: "一天行程概览地图",
    legend: "编号和连线表示建议游览顺序，并非实际道路或实时导航。可选地点不连接到主行程。",
    single: "此选项标记一个主要地点。请查看访问安排和返程说明。",
    missing: "部分灵活停靠点没有固定坐标，请按当天情况选择。",
    select: "在地图上查看", navigation: "打开Naver地图", navigationHelp: "打开地点后选择路线并设置出发地。出发前确认交通方式和时间。",
    approximate: "大致区域位置", mapFailure: "背景地图加载失败，地点列表与导航链接仍可使用。",
    story: "为什么这部作品适合这样的一天", storyHelp: "了解拍摄依据、韩国文化和选择背后的场景。",
    editionTitle: "想围绕这个地点安排一整天吗？", editionHelp: "Old Seoul on Screen包含：", editionAsk: "比较另一个完整的一天行程", editionCta: "比较路线和样页 · $4.90",
    editionScope: "另一个周二至周六09:00–17:00、步行约5公里的行程，并不涵盖你当前选择的所有地点。",
    editionValue: "提供6种语言版本的10页PDF · 换乘步骤 · 韩文地址 · 备用行程。当前指南、地图和Lens保存仍然免费。", source: "查看运营信息来源",
  }),
  es: {
    explore: "Explorar mapa", done: "Terminar con el mapa",
    change: "Cambiar elección",
    view: "Ver el día y el mapa", title: "Mira cómo se conecta tu día.", duration: "DURACIÓN", area: "ZONA", why: "POR QUÉ ESTE DÍA",
    plan: "Día sugerido", places: "Lugares en el mapa", separate: "Visita opcional o separada", optional: "Mostrar lugares opcionales", map: "Mapa general del día",
    legend: "Los números y líneas indican el orden sugerido entre lugares, no carreteras ni navegación en tiempo real. Las visitas opcionales no se unen a la ruta principal.",
    single: "Esta opción tiene un lugar principal. Consulta el plan de visita y el regreso.",
    missing: "Algunas paradas flexibles no tienen ubicación fija; elige según el plan y las condiciones del día.",
    select: "Ver en el mapa", navigation: "Abrir Naver Map", navigationHelp: "Abre el lugar, selecciona Cómo llegar y el punto de salida. Confirma el transporte y la duración antes de salir.",
    approximate: "Zona aproximada", mapFailure: "No se pudo cargar el mapa base. La lista y los enlaces de navegación siguen disponibles.",
    story: "Por qué este día encaja con la historia", storyHelp: "Fuentes de rodaje, contexto cultural y escenas detrás de la elección.",
    editionTitle: "¿Quieres un día completo alrededor de este lugar?", editionHelp: "Old Seoul on Screen incluye", editionAsk: "Quiero comparar otra ruta de día completo", editionCta: "Comparar ruta y muestras · $4.90",
    editionScope: "Una ruta distinta de 09:00 a 17:00, de martes a sábado, con unos 5 km a pie. No cubre todas las paradas de tu selección actual.",
    editionValue: "PDF de 10 páginas en seis idiomas · transbordos · direcciones en coreano · alternativas. Tu guía, mapa y Lens guardado siguen siendo gratuitos.", source: "Consultar fuente de acceso",
  },
};

const VISIT_COPY = {
  en: { view: "See the visit & map", title: "Your visit, on the map.", plan: "Suggested visit", map: "Visit overview map" },
  ko: { view: "방문 순서와 지도 보기", title: "방문 순서를 지도에서 확인하세요.", plan: "추천 방문 순서", map: "방문 개요 지도" },
  ja: { view: "訪問プランと地図", title: "訪問の流れを地図で確認。", plan: "訪問プラン", map: "訪問マップ" },
  zh: { view: "查看访问安排与地图", title: "在地图上查看访问安排。", plan: "建议访问安排", map: "访问概览地图" }, "zh-hant": taiwanCopy({ view: "查看访问安排与地图", title: "在地图上查看访问安排。", plan: "建议访问安排", map: "访问概览地图" }),
  es: { view: "Ver la visita y el mapa", title: "Tu visita, en el mapa.", plan: "Visita sugerida", map: "Mapa de la visita" },
};
export function getLensRouteCopy(locale: Locale, scope?: "stop") {
  return scope === "stop" ? { ...LENS_ROUTE_COPY[locale], ...VISIT_COPY[locale] } : LENS_ROUTE_COPY[locale];
}
