import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from "@/i18n/config";
import { oldSeoulEdition as edition } from "./old-seoul-edition";
const EN = {
  subtitle: edition.product.subtitle,
  deck: "Follow True Beauty’s public streets, the market seen in Street Food and Vincenzo’s Geumga Plaza — with a palace opening, timed moves and a plan when the day changes.",
  buy: "Get the English PDF", freePlan: "See the free day plan", formatLabel: "FORMAT", format: edition.product.format,
  bestDays: "BEST DAYS", recommendedDays: edition.day.recommendedDays, revised: "REVISED", nextStep: "Find your next step",
  route: "Start & route", alternative: "Rain, late or tired?", previews: "PDF previews",
  languageNote: "The PDF, sample images and detailed route reference below are in English. Purchase information is shown in your selected language.",
  sampleKicker: "INSIDE THE PAID EDITION", sampleTitle: "See the map, moves and Plan B.",
  sampleIntro: "Ten pages designed for your phone, with tappable map links and an offline day sequence. Source-checked planning; not a field-tested itinerary.",
  samples: ["WHOLE-DAY MAP & ORDER", "TRANSFER & EXIT CLOSE-UPS", "RAIN, LATE START & LOW ENERGY"], enlarge: "Enlarge preview", tap: "TAP TO ENLARGE",
  title: "Carry the sequence, not another pin list.", promise: edition.product.promise,
  valueTitle: "Plan for free. Carry it offline.", free: "Free web", paid: "Paid PDF", freeValue: edition.product.value.free, paidValue: edition.product.value.paid, limit: edition.product.value.limit,
  once: "ONE-TIME · ENGLISH PDF", includes: ["10 saved pages with linked maps and stop cards", "Arrival, stay, transfer and buffer for every stop", "Korean address cards and map QR codes", "Food ordering help and walk-in strategy", "3 mapped Plan B options + Monday/Sunday notes", "Sources, version and information date"],
  delivery: edition.product.delivery, refund: edition.product.refund,
  busy: "Connecting…", error: "Could not open checkout. Please try again shortly.",
};
type Copy = typeof EN;
const BASE_PURCHASE_COPY: Record<Locale, Copy> = {
  en: EN,
  ko: {
    subtitle: "이야기와 골목, 한국의 식탁", deck: "여신강림의 공개 거리, 스트리트 푸드의 시장, 빈센조의 금가프라자를 궁궐에서 시작하는 하루로 잇습니다. 이동 시간과 일정이 바뀔 때의 대안도 함께 확인하세요.",
    buy: "영어판 PDF 구매", freePlan: "무료 하루 동선 보기", formatLabel: "형식", format: "모바일용 10쪽 PDF · 영어판", bestDays: "추천 요일", recommendedDays: "화요일–토요일", revised: "수정일", nextStep: "다음 행동 찾기", route: "출발점과 동선", alternative: "비·늦은 출발·피로 대안", previews: "PDF 미리보기",
    languageNote: "PDF와 샘플 이미지, 아래의 상세 동선 참고 자료는 영어로 제공됩니다. 구매 안내는 선택한 언어로 표시됩니다.",
    sampleKicker: "유료 자료 미리보기", sampleTitle: "지도·이동·대안을 확인하세요.", sampleIntro: "지도 링크와 오프라인 하루 순서를 담은 휴대폰용 10쪽 자료입니다. 출처를 확인한 계획이며 현장 답사를 마친 일정은 아닙니다.", samples: ["전체 하루 지도와 순서", "환승·출구 확대 안내", "비·늦은 출발·피로 대안"], enlarge: "미리보기 확대", tap: "눌러서 확대",
    title: "핀 목록을 넘어 하루의 순서를 가져가세요.", promise: "작품으로 이어지는 서울의 하루를 문화 맥락과 도보 이동에 필요한 안내로 구성했습니다.", valueTitle: "계획은 무료로, 자료는 오프라인으로.", free: "무료 웹", paid: "유료 PDF", freeValue: "하루 순서·운영 정보·지도·상황별 대안을 웹에서 확인하세요.", paidValue: "장소별 연결 페이지·보여줄 한국어 지명·이동 요약 3개·오프라인 대안 지도를 한 파일에 저장하려는 분을 위한 자료입니다.", limit: "저장형 참고 자료이며 오프라인 GPS가 아닙니다. 실시간 길찾기·출발 정보·외부 링크에는 인터넷이 필요합니다. 현장 답사는 진행하지 않았습니다.", once: "일회성 결제 · 영어판 PDF", includes: ["지도와 장소 카드가 연결된 10쪽", "각 장소의 도착·체류·이동·여유시간", "한국어 주소 카드와 지도 QR", "음식 주문과 예약 없이 방문하는 방법", "대안 지도 3가지와 월요일·일요일 안내", "출처·버전·정보 기준일"], delivery: "결제 확인 후 복귀 페이지에서 영어판 PDF를 다운로드합니다. 회원가입은 필요하지 않습니다. 재다운로드를 위해 복귀 페이지를 보관해 주세요. 페이지를 잃어버렸다면 주문 이메일을 적어 hello@kspottravel.com으로 문의하세요.", refund: "PDF를 다운로드하거나 전달받지 않은 경우 구매 후 14일 이내 전액 환불이 가능합니다. 주문 이메일을 적어 hello@kspottravel.com으로 문의하세요.", busy: "결제 연결 중…", error: "결제 페이지를 열지 못했습니다. 잠시 후 다시 시도해 주세요.",
  },
  ja: {
    subtitle: "物語と路地、韓国の食卓", deck: "女神降臨の公開された街並み、ストリート・グルメの市場、ヴィンチェンツォのクムガプラザへ。宮殿から始まる1日に移動時間と予定変更の選択肢を組み込みました。",
    buy: "英語版PDFを購入", freePlan: "無料の1日ルートを見る", formatLabel: "形式", format: "モバイル対応10ページPDF · 英語版", bestDays: "おすすめの曜日", recommendedDays: "火曜日～土曜日", revised: "改訂日", nextStep: "次の行動を探す", route: "出発点とルート", alternative: "雨・遅い出発・疲れた時", previews: "PDFプレビュー",
    languageNote: "PDF、サンプル画像、以下の詳細ルート資料は英語です。購入案内は選択した言語で表示しています。",
    sampleKicker: "有料版の内容", sampleTitle: "地図・移動・代替プランを確認。", sampleIntro: "地図リンクとオフラインで確認できる行程を収録したスマートフォン向け10ページ。出典を確認した計画で、現地踏査済みの行程ではありません。", samples: ["1日全体の地図と順序", "乗り換え・出口の拡大図", "雨・遅い出発・疲れた時の代案"], enlarge: "プレビューを拡大", tap: "タップで拡大",
    title: "ピンの一覧ではなく、1日の流れを持ち歩く。", promise: "作品を通して旧市街を巡るソウルの1日。文化的な背景と歩くための実用情報をまとめました。", valueTitle: "計画は無料で。資料はオフラインで。", free: "無料ウェブ", paid: "有料PDF", freeValue: "訪問順、営業情報、地図、代替プランはウェブで確認できます。", paidValue: "場所別のリンクページ、見せて使える韓国語の地名、3区間の移動要約、オフライン用の代替地図を1つのファイルに保存できます。", limit: "保存用の参考資料で、オフラインGPSではありません。リアルタイムの経路、出発情報、外部リンクにはインターネットが必要です。現地踏査はしていません。", once: "買い切り · 英語版PDF", includes: ["地図と場所カードをリンクした10ページ", "各地点の到着・滞在・移動・余裕時間", "韓国語の住所カードと地図QR", "料理の注文と予約なしで訪問するヒント", "3つの代替地図と月曜・日曜の注意点", "出典・版番号・情報の基準日"], delivery: "決済確認後、戻り先のページで英語版PDFをダウンロードできます。登録は不要です。再ダウンロードのためにページを保存してください。ページを失った場合は、注文時のメールアドレスを添えて hello@kspottravel.com へご連絡ください。", refund: "PDFをダウンロードまたは受領していない場合、購入後14日以内は全額返金できます。注文時のメールアドレスを添えて hello@kspottravel.com へご連絡ください。", busy: "決済に接続中…", error: "決済ページを開けませんでした。少し待って再度お試しください。",
  },
  zh: {
    subtitle: "故事、街巷与韩国餐桌", deck: "从宫殿出发，走过《女神降临》的公共街道、《街头美食》的市场与《文森佐》的金加大厦。一天的安排包含移动时间和行程变化时的备选方案。",
    buy: "购买英文版 PDF", freePlan: "查看免费一日路线", formatLabel: "格式", format: "10页手机适配PDF · 英文版", bestDays: "建议日期", recommendedDays: "周二至周六", revised: "修订日期", nextStep: "找到下一步", route: "起点与路线", alternative: "下雨、晚出发或疲惫时", previews: "PDF 预览",
    languageNote: "PDF、样张和下方详细路线参考资料均为英文。购买说明以您选择的语言显示。",
    sampleKicker: "付费资料预览", sampleTitle: "先看地图、交通与备选方案。", sampleIntro: "适合手机阅读的10页资料，含可点击的地图链接和离线行程顺序。已核对资料来源，尚未实地踏查。", samples: ["全天地图与顺序", "换乘与出口放大图", "下雨、晚出发与疲惫时的方案"], enlarge: "放大预览", tap: "点击放大",
    title: "带走一天的顺序，而不只是一串地点。", promise: "以影视作品串起首尔旧城的一天，结合文化背景与步行所需的实用信息。", valueTitle: "免费规划，离线携带。", free: "免费网站", paid: "付费PDF", freeValue: "可在网站免费查看地点顺序、营业信息、地图与备选方案。", paidValue: "将可跳转的地点页面、可出示的韩文地名、3段移动摘要和离线备选地图保存在一个文件中。", limit: "这是可保存的参考资料，不是离线 GPS。实时导航、发车信息与外部链接仍需联网。路线尚未实地踏查。", once: "一次性付款 · 英文版PDF", includes: ["10页资料，附地图与地点卡片链接", "各站的抵达、停留、移动与缓冲时间", "韩文地址卡与地图二维码", "点餐帮助与无预约到店建议", "3种备选地图及周一、周日注意事项", "来源、版本与信息日期"], delivery: "付款确认后，在返回页面下载英文版PDF，无需注册。请保留该页面以便再次下载；如果丢失页面，请附上订单邮箱联系 hello@kspottravel.com。", refund: "如果尚未下载或收到PDF，可在购买后14天内申请全额退款。请附上订单邮箱并联系 hello@kspottravel.com。", busy: "正在连接支付…", error: "无法打开支付页面，请稍后重试。",
  }, "zh-hant": taiwanCopy({
    subtitle: "故事、街巷与韩国餐桌", deck: "从宫殿出发，走过《女神降临》的公共街道、《街头美食》的市场与《文森佐》的金加大厦。一天的安排包含移动时间和行程变化时的备选方案。",
    buy: "购买英文版 PDF", freePlan: "查看免费一日路线", formatLabel: "格式", format: "10页手机适配PDF · 英文版", bestDays: "建议日期", recommendedDays: "周二至周六", revised: "修订日期", nextStep: "找到下一步", route: "起点与路线", alternative: "下雨、晚出发或疲惫时", previews: "PDF 预览",
    languageNote: "PDF、样张和下方详细路线参考资料均为英文。购买说明以您选择的语言显示。",
    sampleKicker: "付费资料预览", sampleTitle: "先看地图、交通与备选方案。", sampleIntro: "适合手机阅读的10页资料，含可点击的地图链接和离线行程顺序。已核对资料来源，尚未实地踏查。", samples: ["全天地图与顺序", "换乘与出口放大图", "下雨、晚出发与疲惫时的方案"], enlarge: "放大预览", tap: "点击放大",
    title: "带走一天的顺序，而不只是一串地点。", promise: "以影视作品串起首尔旧城的一天，结合文化背景与步行所需的实用信息。", valueTitle: "免费规划，离线携带。", free: "免费网站", paid: "付费PDF", freeValue: "可在网站免费查看地点顺序、营业信息、地图与备选方案。", paidValue: "将可跳转的地点页面、可出示的韩文地名、3段移动摘要和离线备选地图保存在一个文件中。", limit: "这是可保存的参考资料，不是离线 GPS。实时导航、发车信息与外部链接仍需联网。路线尚未实地踏查。", once: "一次性付款 · 英文版PDF", includes: ["10页资料，附地图与地点卡片链接", "各站的抵达、停留、移动与缓冲时间", "韩文地址卡与地图二维码", "点餐帮助与无预约到店建议", "3种备选地图及周一、周日注意事项", "来源、版本与信息日期"], delivery: "付款确认后，在返回页面下载英文版PDF，无需注册。请保留该页面以便再次下载；如果丢失页面，请附上订单邮箱联系 hello@kspottravel.com。", refund: "如果尚未下载或收到PDF，可在购买后14天内申请全额退款。请附上订单邮箱并联系 hello@kspottravel.com。", busy: "正在连接支付…", error: "无法打开支付页面，请稍后重试。",
  }),
  es: {
    subtitle: "Historias, calles y una mesa coreana", deck: "Recorre las calles públicas de True Beauty, el mercado de Street Food y Geumga Plaza de Vincenzo. Un día que empieza en un palacio, con tiempos de traslado y alternativas si cambian los planes.",
    buy: "Comprar PDF en inglés", freePlan: "Ver la ruta gratuita", formatLabel: "FORMATO", format: "PDF móvil de 10 páginas · edición en inglés", bestDays: "DÍAS RECOMENDADOS", recommendedDays: "De martes a sábado", revised: "REVISADO", nextStep: "Encuentra el siguiente paso", route: "Inicio y ruta", alternative: "¿Lluvia, salida tardía o cansancio?", previews: "Vistas previas del PDF",
    languageNote: "El PDF, las imágenes de muestra y la referencia detallada de la ruta que sigue están en inglés. La información de compra aparece en el idioma seleccionado.",
    sampleKicker: "DENTRO DE LA EDICIÓN DE PAGO", sampleTitle: "Consulta los mapas, traslados y alternativas.", sampleIntro: "Diez páginas para el móvil, con enlaces a mapas y una secuencia del día consultable sin conexión. Plan basado en fuentes; no se ha comprobado sobre el terreno.", samples: ["MAPA Y ORDEN DEL DÍA", "DETALLES DE TRANSBORDOS Y SALIDAS", "LLUVIA, SALIDA TARDÍA Y CANSANCIO"], enlarge: "Ampliar muestra", tap: "TOCA PARA AMPLIAR",
    title: "Lleva el orden del día, no otra lista de lugares.", promise: "Un día por el Seúl antiguo a través de la pantalla, con contexto cultural y detalles prácticos para recorrerlo a pie.", valueTitle: "Planifica gratis. Lleva la guía sin conexión.", free: "Web gratuita", paid: "PDF de pago", freeValue: "Consulta gratis el orden de visitas, horarios, mapas y alternativas en la web.", paidValue: "Guarda en un archivo las páginas enlazadas de cada parada, los nombres coreanos para mostrar, tres resúmenes de traslados y mapas alternativos sin conexión.", limit: "Es una referencia guardada, no un GPS sin conexión. Las indicaciones en tiempo real, salidas actuales y enlaces externos necesitan internet. La ruta no se ha comprobado sobre el terreno.", once: "PAGO ÚNICO · PDF EN INGLÉS", includes: ["10 páginas con mapas y fichas enlazadas", "Llegada, estancia, traslado y margen por parada", "Tarjetas de direcciones en coreano y códigos QR", "Ayuda para pedir comida y visitas sin reserva", "3 alternativas con mapa y notas para lunes y domingos", "Fuentes, versión y fecha de la información"], delivery: "Descarga el PDF en inglés en la página de regreso cuando se confirme el pago. No necesitas una cuenta. Conserva esa página para volver a descargarlo; si la pierdes, escribe a hello@kspottravel.com e indica el correo del pedido.", refund: "Reembolso completo en los 14 días posteriores a la compra si el PDF no se ha descargado ni entregado. Contacta con hello@kspottravel.com e indica el correo del pedido.", busy: "Conectando con el pago…", error: "No se pudo abrir el pago. Inténtalo de nuevo en breve.",
  },
};

const LANGUAGE_DELIVERY = {
  "en": {
    "buy": "Get the English PDF",
    "format": "10-page mobile PDF · English · all 6 language editions included",
    "once": "ONE-TIME · 6 LANGUAGE EDITIONS",
    "languageNote": "Your selected language is the default PDF download. One purchase includes English, Korean, Japanese, Simplified Chinese, Traditional Chinese and Spanish. Maps and itinerary are the same in every edition. Optional research notes below remain in English.",
    "delivery": "After payment confirmation, download your language edition on the return page. You can also choose another included language without paying again. No account is needed. Keep the page for re-downloads; if lost, contact hello@kspottravel.com with your order email."
  },
  "ko": {
    "buy": "한국어 PDF 구매",
    "format": "모바일 10쪽 PDF · 한국어 · 6개 언어판 포함",
    "once": "일회성 결제 · 6개 언어판 포함",
    "languageNote": "선택한 언어의 PDF가 기본 다운로드입니다. 한 번 구매하면 영어·한국어·일본어·간체·번체·스페인어판을 모두 받을 수 있습니다. 지도와 일정은 동일합니다. 아래의 선택형 조사 기록은 영어로 유지됩니다.",
    "delivery": "결제 확인 후 복귀 페이지에서 한국어 PDF를 다운로드하세요. 추가 결제 없이 다른 언어판도 선택할 수 있습니다. 회원가입은 필요하지 않습니다. 재다운로드를 위해 페이지를 보관하고, 잃어버린 경우 주문 이메일과 함께 hello@kspottravel.com으로 문의하세요."
  },
  "ja": {
    "buy": "日本語PDFを購入",
    "format": "モバイル10ページPDF · 日本語 · 全6言語版を含む",
    "once": "買い切り · 全6言語版を含む",
    "languageNote": "選択中の言語がPDFの初期設定です。1回の購入で英語・韓国語・日本語・簡体字・繁体字・スペイン語の全版を利用できます。地図と行程は共通です。下記の任意の調査記録は英語です。",
    "delivery": "決済確認後、戻り先のページで日本語PDFをダウンロードできます。追加支払いなしで別の言語版も選択可能です。登録不要。再ダウンロード用にページを保存し、紛失した場合は注文時のメールアドレスを添えて hello@kspottravel.com へご連絡ください。"
  },
  "zh": {
    "buy": "购买简体中文PDF",
    "format": "10页手机PDF · 简体中文 · 包含6种语言版本",
    "once": "一次购买 · 包含6种语言版本",
    "languageNote": "PDF默认使用当前所选语言。一次购买包含英语、韩语、日语、简体中文、繁体中文和西班牙语版本；地图与行程相同。下方可选研究记录仍为英文。",
    "delivery": "付款确认后，在返回页面下载简体中文PDF，也可选择其他语言版本，无需再次付款或注册。请保留页面以便再次下载；页面丢失时，附上订单邮箱联系 hello@kspottravel.com。"
  },
  "zh-hant": {
    "buy": "購買繁體中文PDF",
    "format": "10頁手機PDF・繁體中文・包含6種語言版本",
    "once": "一次購買・包含6種語言版本",
    "languageNote": "PDF預設使用目前選擇的語言。一次購買包含英語、韓語、日語、簡體中文、繁體中文及西班牙語版本；地圖與行程相同。繁體版以台灣用語為主，另附香港常用詞對照。下方選讀的研究紀錄仍為英文。",
    "delivery": "付款確認後，在返回頁面下載繁體中文PDF，也可選擇其他語言版本，無須再次付款或註冊。請保留頁面以便重新下載；若遺失頁面，請附上訂單電子郵件地址聯絡 hello@kspottravel.com。"
  },
  "es": {
    "buy": "Comprar PDF en español",
    "format": "PDF móvil de 10 páginas · español · incluye 6 idiomas",
    "once": "PAGO ÚNICO · INCLUYE 6 IDIOMAS",
    "languageNote": "La descarga usa inicialmente el idioma seleccionado. Una compra incluye inglés, coreano, japonés, chino simplificado, chino tradicional y español, con los mismos mapas e itinerario. Las notas de investigación opcionales de abajo siguen en inglés.",
    "delivery": "Tras confirmar el pago, descarga el PDF en español en la página de regreso. Puedes elegir otros idiomas sin volver a pagar. No necesitas una cuenta. Conserva la página para futuras descargas; si la pierdes, escribe a hello@kspottravel.com con el correo del pedido."
  }
};
export const EDITION_PURCHASE_COPY = Object.fromEntries(
  Object.entries(BASE_PURCHASE_COPY).map(([locale, value]) => [locale, { ...value, ...LANGUAGE_DELIVERY[locale as Locale] }]),
) as Record<Locale, Copy>;
