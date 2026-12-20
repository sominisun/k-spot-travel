import { taiwanCopy } from "@/i18n/traditional";
import { EDITION_OPERATIONS } from "./edition-operations-copy";
import type { Locale } from "@/i18n/config";

export type EditionRouteCopy = {
  freeKicker: string;
  freeTitle: string;
  freeIntro: string;
  startTitle: string;
  startBody: string;
  openStart: string;
  openMap: string;
  directionsHelp: string;
  stopNames: string[];
  stopContexts: string[];
  entrances: string[];
  openStops: string[];
  next: string;
  finish: string;
  seeStop: string;
  routes: string[];
  transferNotes: string[];
  walk: string;
  difficulty: string;
  budget: string;
  details: string;
  hours: string;
  price: string;
  alternative: string;
  craftMuseum: string;
  monday: string;
  sunday: string;
  planTitle: string;
  planIntro: string;
  planGroup: string;
  skip: string;
  keep: string;
  rejoin: string;
  planFinish: string;
  mapLegend: string;
  mapStops: string;
  mapDisclaimer: string;
  sundaySwitch: string;
  mapHelp: string;
  museumHours: string;
  planLabels: Record<string, string>;
  planTitles: Record<string, string>;
  planSummaries: Record<string, string>;
  planChanges: Record<string, string>;
  planGuards: Record<string, string>;
  planSkips: Record<string, string>;
  planStarts: Record<string, string>;
  planEnds: Record<string, string>;
  openPlan: Record<string, string>;
};

const en: EditionRouteCopy = {
  freeKicker: "FREE TRIP CUT", freeTitle: "One day, four acts",
  freeIntro: "Use this free route to plan your day. The paid PDF keeps maps, moves, Korean address cards and alternatives together for offline reference.",
  startTitle: "Start at 09:00 · Deoksugung", startBody: "Enter through Daehanmun beside City Hall Station exits 1–2. This is a self-guided day; there is no guide to meet.",
  openStart: "Open Deoksugung in Naver Map", openMap: "View full-day map (image)", directionsHelp: "Choose Directions in Naver Map and set your own starting point. Travel to the first stop is separate from this itinerary.",
  stopNames: ["Deoksugung Palace and Stonewall Walkway", "Bukchon public street cluster", "Gwangjang Market Food Street", "Sewoon Cheonggye and Cheonggyecheon"],
  stopContexts: ["A historical prologue, not a claimed scene from one title.", "Official True Beauty area; use public Yunboseon-gil streets.", "A working market connected to Netflix’s Street Food.", "The selected Geumga Plaza filming destination is the building at 160 Cheonggyecheon-ro."],
  entrances: ["Daehanmun Gate beside City Hall Station exits 1–2.", "Anguk Station Line 3, Exit 1; stay on public commercial and cultural streets.", "Line 1 Jongno 5-ga Exit 8 → East Gate (광장시장동문); current access is not field-checked.", "Navigate to 세운청계상가, 청계천로 160, not Sewoon Sangga at 159. The building pin is not a verified door."],
  openStops: ["Open Deoksugung", "Open Bukchon Yunboseon-gil", "Open Gwangjang Market Food Street", "Open Sewoon Cheonggye at 160"],
  next: "Next", finish: "Finish here", seeStop: "See stop", routes: ["Take Line 1 from City Hall to Jongno 3-ga, transfer to Line 3 for Anguk. Allow 35 minutes including the exit walk.", "Return to Anguk, take Line 3 to Jongno 3-ga, transfer to Line 1 for Jongno 5-ga Exit 8. Allow 30 minutes plus the lunch buffer.", "Leave by Gwangjang West Gate and walk to Sewoon Cheonggye at 160. Allow 15 minutes and recheck the live route.", "Finish with a 15–25 minute public Cheonggyecheon walk or an Euljiro café."],
  transferNotes: ["Planning route; live Naver results may suggest another transfer.", "12:30–13:00 remains free for queues, toilets or rest.", "The destination is a building pin, not a verified entrance."],
  walk: "WALK", difficulty: "DIFFICULTY", budget: "DAY BUDGET", details: "Opening hours, next moves and day changes", hours: "Hours", price: "Cost", alternative: "If plans change", craftMuseum: "Craft museum", monday: "Monday", sunday: "Sunday",
  planTitle: "Change your day", planIntro: "Choose one alternative. Rain or Sunday uses the museum; low energy keeps the morning and ends after lunch.", planGroup: "Choose a change to your day", skip: "Skip", keep: "Keep", rejoin: "Rejoin", planFinish: "Finish",
  mapLegend: "Line 1 · Line 3 · dashed teal: walk corridor", mapStops: "01 Palace · 02 Bukchon · 03 Market · 04 Sewoon Cheonggye · M Craft museum. Crossed pin: skip.", mapDisclaimer: "Planning map, not a surveyed walking route. Recheck closures, weather and live directions.", sundaySwitch: "Visiting Sunday? Show the museum version", mapHelp: "Opens a place in Naver Map. Choose Directions and set your start or destination there.", museumHours: "Check museum hours",
  planLabels: { rain: "RAIN / SUNDAY", late: "LATE START", tired: "LOW ENERGY" },
  planTitles: { rain: "Keep the culture. Skip the lanes.", late: "Start at Bukchon at 11:00.", tired: "Make lunch your last stop." },
  planSummaries: { rain: "01 → M (10:50–12:00) → 03 at 13:00 → 04", late: "02 at 11:00 → 03 at 13:00 → 04 at 14:35", tired: "01 → 02 → 03 · Finish at 14:20" },
  planChanges: { rain: "Replace Bukchon with Seoul Museum of Craft Art near Anguk Exit 1.", late: "Drop the palace. Keep one hour on public streets, then leave at 12:00.", tired: "Finish at Gwangjang at 14:20. Drop Sewoon Cheonggye and the final walk." },
  planGuards: { rain: EDITION_OPERATIONS.en.rainGuard, late: "On Sunday use the museum version. Travel to Anguk is separate.", tired: "Shorter, not step-free. Check your journey home from Jongno 5-ga." },
  planSkips: { rain: "02 · Bukchon lanes", late: "01 · Palace", tired: "04 · Sewoon Cheonggye + final walk" },
  planStarts: { rain: "M · Craft museum, 10:50–12:00", late: "02 · Anguk Exit 1, 11:00", tired: "01 → 02 → 03, until lunch" },
  planEnds: { rain: "03 · Market, 13:00", late: "03 · Market, 13:00", tired: "03 · Market, 14:20" },
  openPlan: { rain: "Open Seoul Museum of Craft Art", late: "Open Anguk Exit 1", tired: "Open Jongno 5-ga Station" },
};

export const EDITION_ROUTE_COPY: Record<Locale, EditionRouteCopy> = {
  en,
  ko: {
    ...en, freeKicker: "무료 하루 동선", freeTitle: "하루, 네 장면", freeIntro: "무료 동선으로 하루를 계획하세요. 유료 PDF는 지도·이동·한국어 주소 카드·대안을 오프라인 참고용으로 한데 모읍니다.",
    startTitle: "09:00 시작 · 덕수궁", startBody: "시청역 1–2번 출구 옆 대한문으로 입장하세요. 가이드와 만나는 상품이 아닌 자유 일정입니다.", openStart: "네이버 지도에서 덕수궁 열기", openMap: "하루 전체 지도 보기(이미지)", directionsHelp: "네이버 지도에서 길찾기를 누르고 본인의 출발지를 설정하세요. 첫 장소까지의 이동은 이 일정 시간에 포함되지 않습니다.",
    stopNames: ["덕수궁과 돌담길", "북촌 공공 거리 구간", "광장시장 먹거리장터", "세운청계상가와 청계천"], stopContexts: ["특정 작품의 촬영지로 주장하지 않는 역사적 도입부입니다.", "공식 《여신강림》 연계 지역입니다. 윤보선길의 공공 거리만 이용하세요.", "넷플릭스 《길 위의 셰프들》과 연결된 실제 운영 시장입니다.", "금가프라자 촬영 목적지는 청계천로 160의 세운청계상가입니다."],
    entrances: ["시청역 1–2번 출구 옆 대한문.", "3호선 안국역 1번 출구. 상업·문화 공공 거리만 이용하세요.", "1호선 종로5가역 8번 출구 → 광장시장동문. 현재 출입 상태는 현장 확인 전입니다.", "159 세운상가가 아니라 세운청계상가(청계천로 160)로 길찾기하세요. 건물 핀은 확인된 출입문이 아닙니다."], openStops: ["덕수궁 열기", "북촌 윤보선길 열기", "광장시장 먹거리장터 열기", "청계천로 160 세운청계상가 열기"],
    next: "다음", finish: "여기서 마무리", seeStop: "장소 보기", routes: ["시청역에서 1호선으로 종로3가역, 3호선으로 환승해 안국역으로 이동하세요. 출구 이동까지 35분을 잡습니다.", "안국역으로 돌아가 3호선으로 종로3가역, 1호선으로 환승해 종로5가역 8번 출구로 이동하세요. 이동 30분과 점심 여유시간을 둡니다.", "광장시장서문에서 청계천로 160 세운청계상가까지 걸으세요. 15분을 잡고 출발 전 실시간 경로를 다시 확인하세요.", "청계천 공공 산책로를 15–25분 걷거나 을지로 카페에서 마무리하세요."], transferNotes: ["계획용 경로이며 실시간 네이버 지도는 다른 환승을 제안할 수 있습니다.", "12:30–13:00은 대기·화장실·휴식을 위한 여유시간입니다.", "목적지는 건물 핀이며 확인된 출입문이 아닙니다."],
    walk: "도보", difficulty: "난이도", budget: "하루 예산", details: "운영시간·다음 이동·일정 변경", hours: "운영", price: "비용", alternative: "일정이 달라질 때", craftMuseum: "공예박물관", monday: "월요일", sunday: "일요일",
    planTitle: "하루 바꾸기", planIntro: "한 가지 대안을 선택하세요. 비 또는 일요일에는 박물관안을, 피곤할 때는 점심 뒤 끝나는 짧은 안을 이용합니다.", planGroup: "하루 변경안 선택", skip: "제외", keep: "유지", rejoin: "합류", planFinish: "마무리", mapLegend: "1호선 · 3호선 · 청록 점선: 도보 구간", mapStops: "01 궁궐 · 02 북촌 · 03 시장 · 04 세운청계상가 · M 공예박물관. 사선 표시는 제외 장소입니다.", mapDisclaimer: "계획용 지도이며 실측 도보 경로가 아닙니다. 휴무·날씨·실시간 길찾기를 다시 확인하세요.", sundaySwitch: "일요일 방문인가요? 박물관안 보기", mapHelp: "네이버 지도에서 장소를 엽니다. 길찾기를 누르고 출발지 또는 도착지를 설정하세요.", museumHours: "박물관 운영시간 확인",
    planLabels: { rain: "비 / 일요일", late: "늦은 출발", tired: "피로" }, planTitles: { rain: "문화는 유지하고 주거 골목은 뺍니다.", late: "11:00 북촌에서 시작합니다.", tired: "점심을 마지막 장소로 만듭니다." }, planSummaries: { rain: "01 → M(10:50–12:00) → 13:00 03 → 04", late: "11:00 02 → 13:00 03 → 14:35 04", tired: "01 → 02 → 03 · 14:20 마무리" }, planChanges: { rain: "북촌 대신 안국역 1번 출구 인근 서울공예박물관을 이용하세요.", late: "궁궐은 빼고 공공 거리에서 한 시간 머문 뒤 12:00에 출발하세요.", tired: "14:20 광장시장에서 끝내고 세운청계상가와 마지막 산책을 뺍니다." }, planGuards: { rain: EDITION_OPERATIONS.ko.rainGuard, late: "일요일에는 박물관안을 이용하세요. 안국까지의 이동은 별도입니다.", tired: "짧은 일정이지만 무장애 동선은 아닙니다. 종로5가역 귀가편을 확인하세요." }, planSkips: { rain: "02 · 북촌 골목", late: "01 · 궁궐", tired: "04 · 세운청계상가와 마지막 산책" }, planStarts: { rain: "M · 공예박물관 10:50–12:00", late: "02 · 안국역 1번 출구 11:00", tired: "01 → 02 → 03, 점심까지" }, planEnds: { rain: "03 · 시장 13:00", late: "03 · 시장 13:00", tired: "03 · 시장 14:20" }, openPlan: { rain: "서울공예박물관 열기", late: "안국역 1번 출구 열기", tired: "종로5가역 열기" },
  },
  ja: {
    ...en, freeKicker: "無料の1日ルート", freeTitle: "1日、4つの場面", freeIntro: "この無料ルートで1日を計画できます。有料PDFは、地図・移動・韓国語住所カード・代替案をオフライン参照用にまとめています。", startTitle: "09:00開始 · 徳寿宮", startBody: "市庁駅1–2番出口そばの大漢門から入ります。ガイドとの集合はないセルフガイド旅程です。", openStart: "NAVER Mapで徳寿宮を開く", openMap: "1日全体の地図を見る（画像）", directionsHelp: "NAVER Mapで経路検索を選び、自分の出発地を設定してください。最初の場所までの移動は旅程時間に含まれません。",
    stopNames: ["徳寿宮と石垣道", "北村の公共道路区間", "広蔵市場の飲食通り", "世運清渓商街と清渓川"], stopContexts: ["特定作品の撮影地とは主張しない歴史的な導入です。", "公式の『女神降臨』関連エリア。尹潽善通りの公共道路を利用します。", "Netflix『ストリート・グルメを求めて』につながる営業中の市場です。", "クムガプラザの目的地は清渓川路160の世運清渓商街です。"], entrances: ["市庁駅1–2番出口そばの大漢門。", "3号線安国駅1番出口。公共の商業・文化通りに留まってください。", "1号線鍾路5街駅8番出口 → 広蔵市場東門。現在の入口状況は現地未確認です。", "159番地の世運商街ではなく、世運清渓商街（清渓川路160）を目的地にしてください。建物ピンは確認済みの入口ではありません。"], openStops: ["徳寿宮を開く", "北村・尹潽善通りを開く", "広蔵市場の飲食通りを開く", "清渓川路160の世運清渓商街を開く"], next: "次", finish: "ここで終了", seeStop: "場所を見る", routes: ["市庁駅から1号線で鍾路3街へ行き、3号線に乗り換えて安国へ。出口まで35分を見込みます。", "安国へ戻り、3号線で鍾路3街、1号線に乗り換えて鍾路5街8番出口へ。30分と昼食前の余裕を確保します。", "広蔵市場西門から清渓川路160の世運清渓商街へ歩きます。15分を見込み、出発前に現在の経路を再確認してください。", "清渓川の公共歩道を15–25分歩くか、乙支路のカフェで終了します。"], transferNotes: ["計画用ルートです。NAVER Mapの現在経路が別の乗換を示す場合があります。", "12:30–13:00は行列・トイレ・休憩用です。", "目的地は建物ピンで、確認済みの入口ではありません。"], walk: "徒歩", difficulty: "難易度", budget: "1日予算", details: "営業時間・次の移動・日程変更", hours: "営業", price: "費用", alternative: "予定変更時", craftMuseum: "工芸博物館", monday: "月曜日", sunday: "日曜日",
    planTitle: "1日を変更する", planIntro: "代替案を1つ選んでください。雨・日曜日は博物館案、疲れた日は昼食後に終える短縮案です。", planGroup: "日程変更を選択", skip: "省く", keep: "維持", rejoin: "再合流", planFinish: "終了", mapLegend: "1号線 · 3号線 · 青緑の破線：徒歩区間", mapStops: "01 宮殿 · 02 北村 · 03 市場 · 04 世運清渓商街 · M 工芸博物館。斜線のピンは省略。", mapDisclaimer: "計画用地図で、実測の徒歩経路ではありません。休館・天候・現在の経路を再確認してください。", sundaySwitch: "日曜日ですか？博物館案を表示", mapHelp: "NAVER Mapで場所を開きます。経路検索で出発地または目的地を設定してください。", museumHours: "博物館の開館時間を確認",
    planLabels: { rain: "雨 / 日曜日", late: "遅い開始", tired: "疲れた日" }, planTitles: { rain: "文化は残し、住宅路地を省く。", late: "11:00に北村から開始。", tired: "昼食を最後の場所に。" }, planSummaries: { rain: "01 → M（10:50–12:00）→ 13:00 03 → 04", late: "11:00 02 → 13:00 03 → 14:35 04", tired: "01 → 02 → 03 · 14:20終了" }, planChanges: { rain: "北村の代わりに安国駅1番出口近くのソウル工芸博物館を利用します。", late: "宮殿を省き、公共道路で1時間過ごして12:00に出発します。", tired: "14:20に広蔵市場で終え、世運清渓商街と最後の散歩を省きます。" }, planGuards: { rain: EDITION_OPERATIONS.ja.rainGuard, late: "日曜日は博物館案を利用。安国までの移動は別です。", tired: "短縮案ですがバリアフリーではありません。鍾路5街からの帰路を確認してください。" }, planSkips: { rain: "02 · 北村の路地", late: "01 · 宮殿", tired: "04 · 世運清渓商街と最後の散歩" }, planStarts: { rain: "M · 工芸博物館 10:50–12:00", late: "02 · 安国駅1番出口 11:00", tired: "01 → 02 → 03、昼食まで" }, planEnds: { rain: "03 · 市場 13:00", late: "03 · 市場 13:00", tired: "03 · 市場 14:20" }, openPlan: { rain: "ソウル工芸博物館を開く", late: "安国駅1番出口を開く", tired: "鍾路5街駅を開く" },
  },
  zh: {
    ...en, freeKicker: "免费一日路线", freeTitle: "一天，四幕", freeIntro: "用这条免费路线规划一天。付费PDF把地图、移动提示、韩文地址卡和备选方案汇总，便于离线查看。", startTitle: "09:00出发 · 德寿宫", startBody: "从市厅站1–2号出口旁的大汉门进入。这是自助行程，不与导游会合。", openStart: "在NAVER地图中打开德寿宫", openMap: "查看全天地图（图片）", directionsHelp: "在NAVER地图中选择路线并设置自己的出发点。前往第一站的时间不计入本行程。",
    stopNames: ["德寿宫与石墙路", "北村公共街道路线", "广藏市场美食街", "世运清溪商街与清溪川"], stopContexts: ["历史序章，不声称是某一部作品的具体拍摄地。", "官方《女神降临》关联区域；只走尹潽善路一带公共街道。", "与Netflix《街头绝味》相关的营业市场。", "金加大厦的目的地是清溪川路160号世运清溪商街。"], entrances: ["市厅站1–2号出口旁的大汉门。", "3号线安国站1号出口；只走公共商业和文化街道。", "1号线钟路5街站8号出口 → 广藏市场东门；当前入口状况尚未现场核查。", "导航至世运清溪商街（清溪川路160号），不要误到159号世运商街。建筑定位点并非已核实入口。"], openStops: ["打开德寿宫", "打开北村尹潽善路", "打开广藏市场美食街", "打开清溪川路160号世运清溪商街"], next: "下一站", finish: "在此结束", seeStop: "查看地点", routes: ["从市厅站乘1号线至钟路3街，换乘3号线到安国。包括出站步行预留35分钟。", "返回安国站，乘3号线至钟路3街，换乘1号线到钟路5街站8号出口。预留30分钟及午餐缓冲。", "从广藏市场西门步行至清溪川路160号世运清溪商街。预留15分钟，并在出发前重查实时路线。", "沿清溪川公共步道走15–25分钟，或在乙支路咖啡馆结束。"], transferNotes: ["这是规划路线；NAVER地图实时结果可能建议其他换乘。", "12:30–13:00留给排队、洗手间或休息。", "终点是建筑定位点，并非已核实入口。"], walk: "步行", difficulty: "难度", budget: "一日预算", details: "营业时间、下一段移动与行程变化", hours: "营业", price: "费用", alternative: "计划改变时", craftMuseum: "工艺博物馆", monday: "周一", sunday: "周日",
    planTitle: "调整你的一天", planIntro: "选择一种备选方案。雨天或周日使用博物馆版；疲劳时保留上午并在午餐后结束。", planGroup: "选择行程调整", skip: "跳过", keep: "保留", rejoin: "重新汇合", planFinish: "结束", mapLegend: "1号线 · 3号线 · 青绿色虚线：步行段", mapStops: "01 宫殿 · 02 北村 · 03 市场 · 04 世运清溪商街 · M 工艺博物馆。划线图钉表示跳过。", mapDisclaimer: "这是规划地图，不是实测步行路线。请重查闭馆、天气和实时路线。", sundaySwitch: "周日到访？显示博物馆版", mapHelp: "在NAVER地图中打开地点。选择路线并设置出发地或目的地。", museumHours: "查看博物馆开放时间",
    planLabels: { rain: "雨天 / 周日", late: "晚出发", tired: "体力不足" }, planTitles: { rain: "保留文化，跳过住宅小巷。", late: "11:00从北村开始。", tired: "把午餐设为最后一站。" }, planSummaries: { rain: "01 → M（10:50–12:00）→ 13:00 03 → 04", late: "11:00 02 → 13:00 03 → 14:35 04", tired: "01 → 02 → 03 · 14:20结束" }, planChanges: { rain: "以安国站1号出口附近的首尔工艺博物馆替代北村。", late: "跳过宫殿，在公共街道停留一小时，12:00离开。", tired: "14:20在广藏市场结束，跳过世运清溪商街和最后散步。" }, planGuards: { rain: EDITION_OPERATIONS.zh.rainGuard, late: "周日请使用博物馆版。前往安国的时间另计。", tired: "行程较短，但并非无障碍路线。确认从钟路5街返程。" }, planSkips: { rain: "02 · 北村小巷", late: "01 · 宫殿", tired: "04 · 世运清溪商街和最后散步" }, planStarts: { rain: "M · 工艺博物馆 10:50–12:00", late: "02 · 安国站1号出口 11:00", tired: "01 → 02 → 03，至午餐" }, planEnds: { rain: "03 · 市场 13:00", late: "03 · 市场 13:00", tired: "03 · 市场 14:20" }, openPlan: { rain: "打开首尔工艺博物馆", late: "打开安国站1号出口", tired: "打开钟路5街站" },
  }, "zh-hant": taiwanCopy({
    ...en, freeKicker: "免费一日路线", freeTitle: "一天，四幕", freeIntro: "用这条免费路线规划一天。付费PDF把地图、移动提示、韩文地址卡和备选方案汇总，便于离线查看。", startTitle: "09:00出发 · 德寿宫", startBody: "从市厅站1–2号出口旁的大汉门进入。这是自助行程，不与导游会合。", openStart: "在NAVER地图中打开德寿宫", openMap: "查看全天地图（图片）", directionsHelp: "在NAVER地图中选择路线并设置自己的出发点。前往第一站的时间不计入本行程。",
    stopNames: ["德寿宫与石墙路", "北村公共街道路线", "广藏市场美食街", "世运清溪商街与清溪川"], stopContexts: ["历史序章，不声称是某一部作品的具体拍摄地。", "官方《女神降临》关联区域；只走尹潽善路一带公共街道。", "与Netflix《街头绝味》相关的营业市场。", "金加大厦的目的地是清溪川路160号世运清溪商街。"], entrances: ["市厅站1–2号出口旁的大汉门。", "3号线安国站1号出口；只走公共商业和文化街道。", "1号线钟路5街站8号出口 → 广藏市场东门；当前入口状况尚未现场核查。", "导航至世运清溪商街（清溪川路160号），不要误到159号世运商街。建筑定位点并非已核实入口。"], openStops: ["打开德寿宫", "打开北村尹潽善路", "打开广藏市场美食街", "打开清溪川路160号世运清溪商街"], next: "下一站", finish: "在此结束", seeStop: "查看地点", routes: ["从市厅站乘1号线至钟路3街，换乘3号线到安国。包括出站步行预留35分钟。", "返回安国站，乘3号线至钟路3街，换乘1号线到钟路5街站8号出口。预留30分钟及午餐缓冲。", "从广藏市场西门步行至清溪川路160号世运清溪商街。预留15分钟，并在出发前重查实时路线。", "沿清溪川公共步道走15–25分钟，或在乙支路咖啡馆结束。"], transferNotes: ["这是规划路线；NAVER地图实时结果可能建议其他换乘。", "12:30–13:00留给排队、洗手间或休息。", "终点是建筑定位点，并非已核实入口。"], walk: "步行", difficulty: "难度", budget: "一日预算", details: "营业时间、下一段移动与行程变化", hours: "营业", price: "费用", alternative: "计划改变时", craftMuseum: "工艺博物馆", monday: "周一", sunday: "周日",
    planTitle: "调整你的一天", planIntro: "选择一种备选方案。雨天或周日使用博物馆版；疲劳时保留上午并在午餐后结束。", planGroup: "选择行程调整", skip: "跳过", keep: "保留", rejoin: "重新汇合", planFinish: "结束", mapLegend: "1号线 · 3号线 · 青绿色虚线：步行段", mapStops: "01 宫殿 · 02 北村 · 03 市场 · 04 世运清溪商街 · M 工艺博物馆。划线图钉表示跳过。", mapDisclaimer: "这是规划地图，不是实测步行路线。请重查闭馆、天气和实时路线。", sundaySwitch: "周日到访？显示博物馆版", mapHelp: "在NAVER地图中打开地点。选择路线并设置出发地或目的地。", museumHours: "查看博物馆开放时间",
    planLabels: { rain: "雨天 / 周日", late: "晚出发", tired: "体力不足" }, planTitles: { rain: "保留文化，跳过住宅小巷。", late: "11:00从北村开始。", tired: "把午餐设为最后一站。" }, planSummaries: { rain: "01 → M（10:50–12:00）→ 13:00 03 → 04", late: "11:00 02 → 13:00 03 → 14:35 04", tired: "01 → 02 → 03 · 14:20结束" }, planChanges: { rain: "以安国站1号出口附近的首尔工艺博物馆替代北村。", late: "跳过宫殿，在公共街道停留一小时，12:00离开。", tired: "14:20在广藏市场结束，跳过世运清溪商街和最后散步。" }, planGuards: { rain: EDITION_OPERATIONS.zh.rainGuard, late: "周日请使用博物馆版。前往安国的时间另计。", tired: "行程较短，但并非无障碍路线。确认从钟路5街返程。" }, planSkips: { rain: "02 · 北村小巷", late: "01 · 宫殿", tired: "04 · 世运清溪商街和最后散步" }, planStarts: { rain: "M · 工艺博物馆 10:50–12:00", late: "02 · 安国站1号出口 11:00", tired: "01 → 02 → 03，至午餐" }, planEnds: { rain: "03 · 市场 13:00", late: "03 · 市场 13:00", tired: "03 · 市场 14:20" }, openPlan: { rain: "打开首尔工艺博物馆", late: "打开安国站1号出口", tired: "打开钟路5街站" },
  }),
  es: {
    ...en, freeKicker: "RUTA GRATUITA", freeTitle: "Un día, cuatro actos", freeIntro: "Usa esta ruta gratuita para planificar el día. El PDF de pago reúne mapas, traslados, tarjetas con direcciones en coreano y alternativas para consultarlos sin conexión.", startTitle: "Inicio 09:00 · Deoksugung", startBody: "Entra por la puerta Daehanmun, junto a las salidas 1–2 de City Hall. Es una ruta autoguiada; no hay guía con quien reunirse.", openStart: "Abrir Deoksugung en Naver Map", openMap: "Ver mapa del día completo (imagen)", directionsHelp: "Pulsa Indicaciones en Naver Map y fija tu propio punto de partida. El traslado hasta la primera parada no forma parte del horario.",
    stopNames: ["Palacio Deoksugung y paseo del muro", "Calles públicas de Bukchon", "Calle gastronómica de Gwangjang Market", "Sewoon Cheonggye y Cheonggyecheon"], stopContexts: ["Prólogo histórico; no se presenta como una escena confirmada de una obra concreta.", "Zona oficial vinculada a True Beauty; usa las calles públicas de Yunboseon-gil.", "Mercado en funcionamiento vinculado a Street Food de Netflix.", "El destino de Geumga Plaza es Sewoon Cheonggye, en 160 Cheonggyecheon-ro."], entrances: ["Puerta Daehanmun junto a las salidas 1–2 de City Hall.", "Línea 3, Anguk, salida 1; permanece en calles públicas comerciales y culturales.", "Línea 1, Jongno 5-ga, salida 8 → puerta este de Gwangjang; acceso actual no comprobado en campo.", "Navega a 세운청계상가, 160 Cheonggyecheon-ro, no a Sewoon Sangga en el 159. El pin del edificio no es una puerta verificada."], openStops: ["Abrir Deoksugung", "Abrir Yunboseon-gil en Bukchon", "Abrir la zona gastronómica de Gwangjang", "Abrir Sewoon Cheonggye en el 160"], next: "Siguiente", finish: "Terminar aquí", seeStop: "Ver parada", routes: ["Toma la línea 1 de City Hall a Jongno 3-ga y cambia a la línea 3 hasta Anguk. Reserva 35 minutos incluido el paseo desde la salida.", "Vuelve a Anguk, toma la línea 3 hasta Jongno 3-ga y cambia a la línea 1 hasta Jongno 5-ga, salida 8. Reserva 30 minutos más el margen de almuerzo.", "Sal por la puerta oeste de Gwangjang y camina a Sewoon Cheonggye, 160 Cheonggyecheon-ro. Reserva 15 minutos y revisa la ruta en vivo.", "Termina con 15–25 minutos por el paseo público de Cheonggyecheon o en un café de Euljiro."], transferNotes: ["Ruta de planificación; Naver Map puede proponer otro transbordo en tiempo real.", "12:30–13:00 queda libre para colas, aseos o descanso.", "El destino es el pin del edificio, no una entrada verificada."], walk: "A PIE", difficulty: "DIFICULTAD", budget: "PRESUPUESTO", details: "Horarios, siguientes traslados y cambios del día", hours: "Horario", price: "Coste", alternative: "Si cambia el plan", craftMuseum: "Museo de Artesanía", monday: "Lunes", sunday: "Domingo",
    planTitle: "Cambia el día", planIntro: "Elige una alternativa. Lluvia o domingo usa el museo; poca energía conserva la mañana y termina tras el almuerzo.", planGroup: "Elegir un cambio del día", skip: "Omitir", keep: "Mantener", rejoin: "Retomar", planFinish: "Final", mapLegend: "Línea 1 · Línea 3 · línea turquesa discontinua: tramo a pie", mapStops: "01 Palacio · 02 Bukchon · 03 Mercado · 04 Sewoon Cheonggye · M Museo de Artesanía. Pin tachado: omitir.", mapDisclaimer: "Mapa de planificación, no ruta peatonal medida. Revisa cierres, tiempo y ruta en vivo.", sundaySwitch: "¿Viajas el domingo? Ver la versión del museo", mapHelp: "Abre un lugar en Naver Map. Pulsa Indicaciones y fija origen o destino.", museumHours: "Comprobar horario del museo",
    planLabels: { rain: "LLUVIA / DOMINGO", late: "INICIO TARDE", tired: "POCA ENERGÍA" }, planTitles: { rain: "Mantén la cultura y evita los callejones.", late: "Empieza en Bukchon a las 11:00.", tired: "Haz del almuerzo la última parada." }, planSummaries: { rain: "01 → M (10:50–12:00) → 03 a las 13:00 → 04", late: "02 a las 11:00 → 03 a las 13:00 → 04 a las 14:35", tired: "01 → 02 → 03 · Fin 14:20" }, planChanges: { rain: "Sustituye Bukchon por el Museo de Artesanía de Seúl, cerca de la salida 1 de Anguk.", late: "Omite el palacio. Pasa una hora en calles públicas y sal a las 12:00.", tired: "Termina en Gwangjang a las 14:20. Omite Sewoon Cheonggye y el paseo final." }, planGuards: { rain: EDITION_OPERATIONS.es.rainGuard, late: "El domingo usa la versión del museo. El viaje a Anguk se calcula aparte.", tired: "Más corta, pero no sin escalones. Revisa el regreso desde Jongno 5-ga." }, planSkips: { rain: "02 · callejones de Bukchon", late: "01 · palacio", tired: "04 · Sewoon Cheonggye y paseo final" }, planStarts: { rain: "M · Museo de Artesanía, 10:50–12:00", late: "02 · Anguk salida 1, 11:00", tired: "01 → 02 → 03, hasta el almuerzo" }, planEnds: { rain: "03 · mercado, 13:00", late: "03 · mercado, 13:00", tired: "03 · mercado, 14:20" }, openPlan: { rain: "Abrir Museo de Artesanía de Seúl", late: "Abrir Anguk salida 1", tired: "Abrir estación Jongno 5-ga" },
  },
};
