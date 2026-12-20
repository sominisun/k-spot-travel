import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from "@/i18n/config";

export interface KoreaLensUiCopy {
  connection: { exact: string; context: string; editorial: string };
  saved: string;
  save: string;
  story: string;
  lightSpoilers: string;
  status: string;
  facts: string;
  editorialDraft: string;
  checked: string;
  fieldVisit: string;
  completed: string;
  notYet: string;
  fromScreen: string;
  forYourDay: string;
  practical: string;
  address: string;
  workingPlaceRecord: string;
  supportingSource: string;
  freeTripCut: string;
  optional: string;
  momentsEyebrow: string;
  momentsTitle: string;
  momentsHelp: string;
  behindEyebrow: string;
  draftNotice: string;
  yourLens: string;
  followLens: string;
  followPath: string;
  howItWorks: string;
  steps: Array<{ label: string; text: string }>;
  koreaShown: string;
  selected: string;
  mapOpen: string;
  mapClose: string;
  mapRegion: string;
  place: string;
  places: string;
  mapHelp: string;
  realityCheck: string;
  draftState: string;
  fieldChecked: string;
  noVisit: string;
  keepMoving: string;
  workingEvidence: string;
  editorialEvidence: string;
  sources: string;
}

const en: KoreaLensUiCopy = {
  connection: { exact: "Screen-confirmed place", context: "Understand the story here", editorial: "Chosen for your day" },
  saved: "Saved to My Lens", save: "Save", story: "Story", lightSpoilers: "Light spoilers", status: "Status", facts: "Facts", editorialDraft: "Editorial draft", checked: "Checked", fieldVisit: "Field visit", completed: "Completed", notYet: "Not yet",
  fromScreen: "FROM THE SCREEN", forYourDay: "FOR YOUR DAY", practical: "Open practical details", address: "Address", workingPlaceRecord: "Open working place record", supportingSource: "Check supporting source", freeTripCut: "YOUR FREE TRIP CUT", optional: "Optional",
  momentsEyebrow: "MOMENTS THAT STAY WITH YOU", momentsTitle: "The screen memory behind the choice.", momentsHelp: "Each moment separates what the work makes you feel from what a traveler can responsibly experience.", behindEyebrow: "KOREA BEHIND THE SCENE",
  draftNotice: "Editorial preview · filming sources and live access still require review", yourLens: "YOUR LENS", followLens: "FOLLOW THE LENS", followPath: "Meaning → places → one real day", howItWorks: "How Korea Lens works",
  steps: [{ label: "WATCHED IT", text: "Begin with the title you loved." }, { label: "UNDERSTAND IT", text: "See the Korea behind the frame." }, { label: "EXPERIENCE IT", text: "Choose what belongs in your day." }],
  koreaShown: "THE KOREA IT SHOWED", selected: "SELECTED", mapOpen: "See this Lens on the map", mapClose: "Close this Lens map", mapRegion: "route map", place: "place", places: "places", mapHelp: "Use this for orientation, then confirm live navigation before you leave.", realityCheck: "REALITY CHECK", draftState: "EDITORIAL DRAFT · SOURCE CHECK REQUIRED", fieldChecked: "FIELD CHECKED", noVisit: "NO ON-SITE VISIT YET", keepMoving: "KEEP YOUR KOREA MOVING", workingEvidence: "Working evidence", editorialEvidence: "Editorial evidence", sources: "sources",
};

const ko: KoreaLensUiCopy = {
  connection: { exact: "화면으로 확인된 장소", context: "이곳에서 이야기를 이해하기", editorial: "하루를 위해 고른 장소" },
  saved: "My Lens에 저장됨", save: "저장", story: "이야기", lightSpoilers: "가벼운 스포일러", status: "상태", facts: "사실 확인", editorialDraft: "편집 초안", checked: "확인", fieldVisit: "현장 답사", completed: "완료", notYet: "아직 안 함",
  fromScreen: "화면 속 근거", forYourDay: "당신의 하루", practical: "실용 정보 열기", address: "주소", workingPlaceRecord: "작업 중인 장소 기록 보기", supportingSource: "근거 출처 확인", freeTripCut: "무료 TRIP CUT", optional: "선택",
  momentsEyebrow: "마음에 남은 장면", momentsTitle: "선택 뒤에 남아 있는 화면의 기억.", momentsHelp: "작품이 남긴 감정과 여행자가 책임 있게 경험할 수 있는 일을 구분합니다.", behindEyebrow: "장면 뒤의 한국",
  draftNotice: "편집 미리보기 · 촬영 근거와 현장 운영 정보 추가 검토 필요", yourLens: "나의 LENS", followLens: "LENS 따라가기", followPath: "의미 → 장소 → 실제 하루", howItWorks: "Korea Lens 이용 흐름",
  steps: [{ label: "작품 보기", text: "좋아한 작품에서 시작합니다." }, { label: "맥락 이해", text: "장면 뒤의 한국을 읽습니다." }, { label: "직접 경험", text: "내 하루에 맞는 경험을 고릅니다." }],
  koreaShown: "작품이 보여준 한국", selected: "선택됨", mapOpen: "지도에서 이 Lens 보기", mapClose: "Lens 지도 닫기", mapRegion: "여행 경로 지도", place: "장소", places: "장소", mapHelp: "방향을 잡는 용도로 사용하고 출발 전 실시간 길찾기를 다시 확인하세요.", realityCheck: "사실 확인", draftState: "편집 초안 · 출처 확인 필요", fieldChecked: "현장 확인 완료", noVisit: "현장 답사 전", keepMoving: "다음 한국을 이어가기", workingEvidence: "검토 중인 근거", editorialEvidence: "편집 근거", sources: "개 출처",
};

const ja: KoreaLensUiCopy = {
  connection: { exact: "作品で確認された場所", context: "物語を理解する場所", editorial: "一日のための編集提案" },
  saved: "My Lensに保存済み", save: "保存", story: "ストーリー", lightSpoilers: "軽いネタバレ", status: "状態", facts: "確認情報", editorialDraft: "編集ドラフト", checked: "確認日", fieldVisit: "現地確認", completed: "完了", notYet: "未実施",
  fromScreen: "作品の中では", forYourDay: "あなたの一日には", practical: "実用情報を開く", address: "住所", workingPlaceRecord: "作業中の場所情報を見る", supportingSource: "根拠資料を確認", freeTripCut: "無料TRIP CUT", optional: "任意",
  momentsEyebrow: "心に残る場面", momentsTitle: "選択の奥にある画面の記憶。", momentsHelp: "作品が残す感情と、旅行者が責任を持って体験できることを分けて示します。", behindEyebrow: "場面の向こうの韓国",
  draftNotice: "編集プレビュー · 撮影根拠と現地情報は追加確認が必要です", yourLens: "MY LENS", followLens: "LENSをたどる", followPath: "意味 → 場所 → 現実の一日", howItWorks: "Korea Lensの流れ",
  steps: [{ label: "作品を見る", text: "好きな作品から始めます。" }, { label: "背景を知る", text: "画面の向こうの韓国を読みます。" }, { label: "体験を選ぶ", text: "自分の一日に合うものを選びます。" }],
  koreaShown: "作品が映した韓国", selected: "選択中", mapOpen: "このLensを地図で見る", mapClose: "Lensの地図を閉じる", mapRegion: "旅程マップ", place: "か所", places: "か所", mapHelp: "位置関係の確認に使い、出発前にリアルタイム経路を再確認してください。", realityCheck: "事実確認", draftState: "編集ドラフト · 出典確認が必要", fieldChecked: "現地確認済み", noVisit: "現地未確認", keepMoving: "次の韓国へ", workingEvidence: "確認中の資料", editorialEvidence: "編集根拠", sources: "件の出典",
};

const zh: KoreaLensUiCopy = {
  connection: { exact: "画面确认地点", context: "在这里理解故事", editorial: "为你的行程精选" },
  saved: "已保存到 My Lens", save: "保存", story: "故事", lightSpoilers: "轻微剧透", status: "状态", facts: "事实", editorialDraft: "编辑草稿", checked: "核查于", fieldVisit: "实地核查", completed: "已完成", notYet: "尚未",
  fromScreen: "画面依据", forYourDay: "你的旅程", practical: "展开实用信息", address: "地址", workingPlaceRecord: "查看整理中的地点记录", supportingSource: "查看支持来源", freeTripCut: "免费 TRIP CUT", optional: "可选",
  momentsEyebrow: "留在心中的场景", momentsTitle: "选择背后的画面记忆。", momentsHelp: "区分作品带来的感受与旅行者能够负责任体验的内容。", behindEyebrow: "画面背后的韩国",
  draftNotice: "编辑预览 · 拍摄依据和实时开放信息仍需核查", yourLens: "你的 LENS", followLens: "沿着 LENS", followPath: "意义 → 地点 → 真实的一天", howItWorks: "Korea Lens 使用流程",
  steps: [{ label: "看过作品", text: "从你喜欢的作品开始。" }, { label: "理解背景", text: "了解画面背后的韩国。" }, { label: "选择体验", text: "选择适合当天的体验。" }],
  koreaShown: "作品呈现的韩国", selected: "已选择", mapOpen: "在地图上查看此 Lens", mapClose: "关闭 Lens 地图", mapRegion: "旅行路线地图", place: "个地点", places: "个地点", mapHelp: "地图仅用于确认方位，出发前请再次查看实时导航。", realityCheck: "事实核查", draftState: "编辑草稿 · 需要核查来源", fieldChecked: "已实地核查", noVisit: "尚未实地核查", keepMoving: "继续探索韩国", workingEvidence: "核查中的资料", editorialEvidence: "编辑依据", sources: "个来源",
};

const es: KoreaLensUiCopy = {
  connection: { exact: "Lugar confirmado en pantalla", context: "Comprende aquí la historia", editorial: "Elegido para tu día" },
  saved: "Guardado en My Lens", save: "Guardar", story: "Historia", lightSpoilers: "Spoilers leves", status: "Estado", facts: "Datos", editorialDraft: "Borrador editorial", checked: "Revisado", fieldVisit: "Visita de campo", completed: "Completada", notYet: "Pendiente",
  fromScreen: "EN LA PANTALLA", forYourDay: "PARA TU DÍA", practical: "Abrir información práctica", address: "Dirección", workingPlaceRecord: "Abrir ficha de lugar en revisión", supportingSource: "Consultar fuente", freeTripCut: "TU TRIP CUT GRATUITO", optional: "Opcional",
  momentsEyebrow: "MOMENTOS QUE PERMANECEN", momentsTitle: "El recuerdo de pantalla detrás de la elección.", momentsHelp: "Cada momento separa lo que transmite la obra de lo que el viajero puede vivir con responsabilidad.", behindEyebrow: "COREA DETRÁS DE LA ESCENA",
  draftNotice: "Vista editorial · las fuentes y el acceso actual aún requieren revisión", yourLens: "TU LENS", followLens: "SIGUE EL LENS", followPath: "Significado → lugares → un día real", howItWorks: "Cómo funciona Korea Lens",
  steps: [{ label: "LO VISTE", text: "Empieza por el título que te gustó." }, { label: "COMPRÉNDELO", text: "Descubre la Corea detrás del encuadre." }, { label: "VÍVELO", text: "Elige lo que cabe en tu día." }],
  koreaShown: "LA COREA QUE MOSTRÓ", selected: "SELECCIONADO", mapOpen: "Ver este Lens en el mapa", mapClose: "Cerrar el mapa de este Lens", mapRegion: "mapa de la ruta", place: "lugar", places: "lugares", mapHelp: "Úsalo para orientarte y confirma la navegación en tiempo real antes de salir.", realityCheck: "VERIFICACIÓN", draftState: "BORRADOR · FALTA REVISAR FUENTES", fieldChecked: "VISITA DE CAMPO COMPLETADA", noVisit: "SIN VISITA DE CAMPO", keepMoving: "SIGUE EXPLORANDO COREA", workingEvidence: "Fuentes en revisión", editorialEvidence: "Evidencia editorial", sources: "fuentes",
};

const COPY: Record<Locale, KoreaLensUiCopy> = { en, ko, ja, zh, "zh-hant": taiwanCopy(zh), es };

export function getKoreaLensUi(locale: Locale): KoreaLensUiCopy {
  return COPY[locale];
}
