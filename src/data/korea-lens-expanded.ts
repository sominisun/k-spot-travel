import { geoOf, getSpot, imageOf } from "@/lib/data";
import type {
  EvidenceRecord,
  KoreaLensRecord,
  LensChoice,
  LensExperience,
  OperationalFact,
  PlaceRecord,
  TripCutStop,
  VerificationState,
} from "@/data/korea-lens";
import type { Region } from "@/lib/types";

const CHECKED_AT = "2026-09-11";

type PlaceSeed = {
  slug: string;
  sourceIds: string[];
  facts?: Omit<OperationalFact, "checkedAt">[];
  visitability?: PlaceRecord["visitability"];
  override?: Partial<Omit<PlaceRecord, "slug" | "officialSourceIds" | "operationalFacts">>;
};

export type LensFrame = {
  visitScope?: "stop";
  checkedAt?: string;
  exactMediaOnly?: boolean;
  slug: string;
  title: string;
  originalTitle: string;
  placeLabel: string;
  editionLabel: string;
  proposition: string;
  heroIntro: string;
  heroMediaId: string;
  secondaryMediaId?: string;
  mediaFocus?: {
    hero?: string;
    secondary?: string;
    experiences?: Record<string, string>;
  };
  fieldNoteTitle: string;
  fieldNoteTags: string;
  collageNoteTitle: string;
  collageNoteTags: string;
  mediaFlag: string;
  stampLabel: string;
  stampRoute: string;
  choiceTitle: string;
  choiceHelp: string;
  thesisTitle: string;
  experienceTitle: string;
  tripCutTitle: string;
  tripCutIntro: string;
  actionTitle: string;
  actionHelp: string;
  nextTitle: string;
  dek: string;
  lensThesis: string[];
  moments: KoreaLensRecord["moments"];
  choices: LensChoice[];
  experiences: LensExperience[];
  placeSeeds: PlaceSeed[];
  evidence: EvidenceRecord[];
  tripCuts: Record<string, TripCutStop[]>;
  culturalActions: KoreaLensRecord["culturalActions"];
  realityChecks: { label: string; status: string; state: VerificationState }[];
  seo: KoreaLensRecord["seo"];
};

function placeFromSeed(seed: PlaceSeed, checkedAt = CHECKED_AT): PlaceRecord {
  const spot = getSpot(seed.slug);
  const geo = geoOf(seed.slug);
  if (!spot && !seed.override) throw new Error(`Missing expanded Korea Lens place: ${seed.slug}`);

  return {
    slug: seed.slug,
    name: seed.override?.name ?? spot?.name ?? seed.slug,
    koreanName: seed.override?.koreanName ?? spot?.koreanName ?? "",
    navigationQuery: seed.override?.navigationQuery,
    region: seed.override?.region ?? spot?.region ?? "seoul",
    area: seed.override?.area ?? spot?.area ?? "",
    officialAddress: seed.override?.officialAddress ?? spot?.address ?? "",
    lat: seed.override?.lat ?? geo?.lat,
    lng: seed.override?.lng ?? geo?.lng,
    coordinateType: seed.override?.coordinateType ?? (geo?.approx ? "approximate" : geo ? "entrance" : "approximate"),
    visitability: seed.visitability ?? seed.override?.visitability ?? "public",
    officialSourceIds: seed.sourceIds,
    operationalFacts: (seed.facts ?? []).map((fact) => ({ ...fact, checkedAt })),
  };
}

function heroMediaFor(frame: LensFrame) {
  if (frame.exactMediaOnly) return frame.heroMediaId;
  const region = frame.placeSeeds
    .map((seed) => seed.override?.region ?? getSpot(seed.slug)?.region)
    .find(Boolean);
  const regionalFallback = region === "jeju" ? "seongsan-ilchulbong" : "coex-kpop-square";
  const candidates = [
    frame.heroMediaId,
    frame.secondaryMediaId,
    ...frame.placeSeeds.map((seed) => seed.slug),
    regionalFallback,
  ];
  return candidates.find((slug): slug is string => Boolean(slug && imageOf(slug))) ?? regionalFallback;
}

export function makeLens(frame: LensFrame): KoreaLensRecord {
  const heroMediaId = heroMediaFor(frame);
  const secondaryMediaId = frame.secondaryMediaId
    && frame.secondaryMediaId !== heroMediaId
    && imageOf(frame.secondaryMediaId)
    ? frame.secondaryMediaId
    : undefined;

  return {
    visitScope: frame.visitScope,
    slug: frame.slug,
    workSlug: frame.slug,
    status: "review",
    title: frame.title,
    originalTitle: frame.originalTitle,
    dek: frame.dek,
    lensThesis: frame.lensThesis,
    moments: frame.moments,
    spoilerLevel: "light",
    durationLabel: frame.choices[0].durationLabel,
    heroMediaId,
    secondaryMediaId,
    presentation: {
      mediaFocus: {
        hero: frame.mediaFocus?.hero ?? "50% 50%",
        secondary: frame.mediaFocus?.secondary ?? "50% 50%",
        experiences: frame.mediaFocus?.experiences ?? {},
      },
      editionLabel: frame.editionLabel,
      placeLabel: frame.placeLabel,
      proposition: frame.proposition,
      heroIntro: frame.heroIntro,
      heroAlt: `${frame.title.split(" — ")[0]} Korea Lens in ${frame.placeLabel}`,
      secondaryAlt: frame.secondaryMediaId ? `${frame.placeLabel} route context` : undefined,
      fieldNote: "THE KOREA LENS FIELD NOTE",
      fieldNoteTitle: frame.fieldNoteTitle,
      fieldNoteTags: frame.fieldNoteTags,
      collageNote: "SCREEN MEMORY / REAL PLACE",
      collageNoteTitle: frame.collageNoteTitle,
      collageNoteTags: frame.collageNoteTags,
      mediaFlag: frame.mediaFlag,
      stampLabel: frame.stampLabel,
      stampRoute: frame.stampRoute,
      choiceEyebrow: "START WITH WHAT STAYED WITH YOU",
      choiceTitle: frame.choiceTitle,
      choiceHelp: frame.choiceHelp,
      thesisTitle: frame.thesisTitle,
      thesisCta: `Take this Lens into ${frame.placeLabel}`,
      experienceTitle: frame.experienceTitle,
      experienceHelp: "Each label separates a confirmed screen connection from cultural context and our route edit.",
      tripCutTitle: frame.tripCutTitle,
      tripCutIntro: frame.tripCutIntro,
      actionTitle: frame.actionTitle,
      actionHelp: frame.actionHelp,
      realityTitle: "What the screen confirms — and what the day still needs.",
      realityIntro: "Filming evidence and live visitor conditions are checked separately so a memorable scene does not become a false promise.",
      nextTitle: frame.nextTitle,
      nextLinks: [
        { eyebrow: "COMPARE YOUR MOOD", label: "Find My Korea Lens", href: "/planner", destination: "planner" },
        { eyebrow: "KEEP EXPLORING", label: "See all Korea Lens stories", href: "/shows", destination: "shows" },
      ],
    },
    lastEditorialReview: frame.checkedAt ?? CHECKED_AT,
    fieldChecked: false,
    choices: frame.choices,
    experiences: frame.experiences,
    places: frame.placeSeeds.map((seed) => placeFromSeed(seed, frame.checkedAt)),
    evidence: frame.evidence,
    tripCuts: frame.tripCuts,
    culturalActions: frame.culturalActions,
    realityChecks: frame.realityChecks,
    sources: frame.evidence.map((source) => source.id),
    seo: frame.seo,
  };
}

const kpopDemonHunters = makeLens({
  slug: "kpop-demon-hunters",
  title: "KPop Demon Hunters — Seoul Between Stage Light and Old Walls",
  originalTitle: "케이팝 데몬 헌터스",
  placeLabel: "Seoul",
  editionLabel: "KOREA THROUGH THE SCREEN · SEOUL 03",
  proposition: "Choose the Seoul energy you want to step into.",
  heroIntro: "The animation stretches Seoul into a pop arena, then brings its characters back to towers, fortress walls and lived-in hanok streets.",
  heroMediaId: "coex-kpop-square",
  secondaryMediaId: "naksan-park",
  mediaFocus: { hero: "50% 43%", secondary: "50% 50%" },
  fieldNoteTitle: "THE CITY\nBECOMES A STAGE",
  fieldNoteTags: "MUSIC · SYMBOLS · NIGHT CITY",
  collageNoteTitle: "Bright spectacle.\nQuiet old walls.",
  collageNoteTags: "NAMSAN · NAKSAN · BUKCHON",
  mediaFlag: "SEOUL AFTER DARK",
  stampLabel: "SEL",
  stampRoute: "STAGE TO WALL",
  choiceTitle: "Did the stage or the secret Seoul stay with you?",
  choiceHelp: "Take the bright skyline cut, or slow down where the film lets old Seoul hold the emotion.",
  thesisTitle: "The fantasy works because Seoul already carries both scales.",
  experienceTitle: "Three real Seoul anchors behind the animated city.",
  tripCutTitle: "One Seoul, two very different energies.",
  tripCutIntro: "Keep each route geographically honest: Namsan for spectacle, or Jongno for walls and rooftops.",
  actionTitle: "Enjoy the icon without turning the neighborhood into a set.",
  actionHelp: "The film celebrates public spectacle; Bukchon still asks visitors for quiet.",
  nextTitle: "Let the city change register before you choose another screen story.",
  dek: "Pop spectacle, old symbols and the bright scale of contemporary Seoul.",
  lensThesis: [
    "The towers make Seoul feel superhuman, while Naksan and Bukchon give the fantasy a memory older than pop.",
    "Choose one visual language for the day instead of crossing the city to collect every animated reference.",
  ],
  moments: [
    { title: "A skyline turned into a concert", spoilerLabel: "Light context", context: "N Seoul Tower becomes the Saja Boys’ performance space and a symbol of the film’s rising tension.", whyItStays: "The city itself appears to join the show.", reality: "The tower is real; the vast stadium shown around it is an animated invention." },
    { title: "A quiet conversation on the wall", spoilerLabel: "Light context", context: "Naksan Park holds a reflective meeting between Rumi and Jinu above the city.", whyItStays: "Old stone and the night skyline briefly lower the film’s volume.", reality: "The fortress trail is a public walking route, not a controlled photo set." },
  ],
  choices: [
    { id: "stage-light", number: "01", label: "Stage Light", eyebrow: "GO BIG", feeling: "The city that performs", promise: "Follow the tower and city light that make Seoul feel like one enormous stage.", cue: "NAMSAN · SKYLINE · NIGHT", signals: ["music", "city", "energy"], experienceIds: ["kpdh-namsan"], durationLabel: "3–4 hours", choiceNote: "A concentrated dusk-to-night route.", routeSummary: "Namsan Park → N Seoul Tower plaza", isPrimary: true },
    { id: "old-walls", number: "02", label: "Old Walls", eyebrow: "TURN THE VOLUME DOWN", feeling: "The Seoul behind the spectacle", promise: "Walk the fortress wall, then read the hanok roofs with the restraint a residential quarter needs.", cue: "NAKSAN · BUKCHON · MORNING", signals: ["heritage", "reflection", "walking"], experienceIds: ["kpdh-bukchon", "kpdh-naksan"], durationLabel: "4–5 hours", choiceNote: "Visit Bukchon after the 10:00 visitor opening, then continue to late-afternoon Naksan.", routeSummary: "Bukchon Hanok Village → Naksan Park", isPrimary: false },
  ],
  experiences: [
    { id: "kpdh-namsan", placeSlug: "namsan-seoul-tower", connectionType: "exact", evidenceIds: ["kpdh-namsan-source", "nseoul-ops"], badge: "Confirmed screen anchor", contextLabel: "SPECTACLE · NIGHT VIEW", whyHere: "The film uses Seoul’s most legible landmark as performance, temptation and scale.", screenContext: "Netflix places the Saja Boys concert beneath N Seoul Tower. The stadium exists only in the film.", travelerDecision: "Arrive before dusk if you want the free plaza view and the city lights without making the paid observatory the whole visit.", visitDecisions: ["The plaza is free; the observatory is optional and ticketed.", "Use current tower hours and cable-car status before leaving.", "Expect queues around sunset and weekends."], isOptional: false, imageSlug: "namsan-seoul-tower" },
    { id: "kpdh-naksan", placeSlug: "naksan-park", connectionType: "exact", evidenceIds: ["kpdh-seoul-guide", "naksan-ops"], badge: "Confirmed screen anchor", contextLabel: "FORTRESS WALL · REFLECTION", whyHere: "Naksan carries the film’s quieter emotional register without losing the skyline.", screenContext: "Visit Seoul places Rumi and Jinu’s reflective meeting along the Naksan fortress wall.", travelerDecision: "Use the public trail as a real walk; choose sunrise or early evening for softer light and fewer conflicts on the path.", visitDecisions: ["The park is open 24 hours; the exhibition hall keeps separate hours.", "The Hyehwa approach includes an uphill walk.", "Keep the wall path moving when others need to pass."], isOptional: false, imageSlug: "naksan-park" },
    { id: "kpdh-bukchon", placeSlug: "bukchon-hanok-village", connectionType: "cultural-context", evidenceIds: ["kpdh-namsan-source", "bukchon-ops"], badge: "Official Seoul context", contextLabel: "HANOK · LIVED NEIGHBORHOOD", whyHere: "Bukchon supplies the tiled roofs and craft language that ground the film’s fantasy in a real residential district.", screenContext: "Netflix places a meeting between Rumi and Jinu in Bukchon. Keep to public streets and respect residents’ privacy.", travelerDecision: "Go only during the posted visiting window and let craft shops or public cultural spaces carry the experience.", visitDecisions: ["Restricted red-zone visiting hours are 10:00–17:00.", "Keep groups small and voices low.", "Do not film inside homes or block gates."], isOptional: false, imageSlug: "bukchon-hanok-village" },
  ],
  placeSeeds: [
    { slug: "namsan-seoul-tower", sourceIds: ["kpdh-namsan-source", "nseoul-ops"], facts: [
      { kind: "hours", label: "Tower hours", value: "Weekdays 10:00–22:30; weekends 10:00–23:00; last entry 30 minutes before close", sourceId: "nseoul-ops", volatility: "high" },
      { kind: "admission", label: "Admission", value: "Outdoor plaza free; observatory ticketed. Recheck the current fare before purchase", sourceId: "nseoul-ops", volatility: "high" },
      { kind: "transit", label: "Public transport", value: "Chungmuro Station Exit 2, then Namsan circular bus 01", sourceId: "nseoul-ops", volatility: "medium" },
    ] },
    { slug: "naksan-park", sourceIds: ["kpdh-seoul-guide", "naksan-ops"], facts: [
      { kind: "hours", label: "Park access", value: "Park open 24 hours. Naksan Exhibition Hall 09:00–17:00.", sourceId: "naksan-ops", volatility: "medium" },
      { kind: "admission", label: "Admission", value: "Free", sourceId: "naksan-ops", volatility: "low" },
      { kind: "transit", label: "Approach", value: "Hyehwa Station Exit 2, then an uphill walk", sourceId: "naksan-ops", volatility: "medium" },
    ] },
    { slug: "bukchon-hanok-village", sourceIds: ["kpdh-namsan-source", "bukchon-ops"], visitability: "limited", facts: [
      { kind: "hours", label: "Restricted visiting window", value: "10:00–17:00 in the Special Management Area red zone", sourceId: "bukchon-ops", volatility: "high" },
      { kind: "closure", label: "Resident protection", value: "Entry to restricted areas is prohibited from 17:00 to 10:00", sourceId: "bukchon-ops", volatility: "high" },
      { kind: "transit", label: "Public transport", value: "Anguk Station Exit 3, then walk toward Gyedong-gil", sourceId: "bukchon-ops", volatility: "medium" },
    ] },
  ],
  evidence: [
    { id: "kpdh-namsan-source", publisher: "Netflix Tudum", title: "KPop Demon Hunters · N Seoul Tower, Naksan and Bukchon", url: "https://www.netflix.com/tudum/articles/kpop-demon-hunters-locations-guide", sourceTier: "A", sourceType: "filming", supports: ["Saja Boys concert, fictional stadium and Bukchon meeting"], accessedAt: "2026-12-20", language: "en" },
    { id: "kpdh-seoul-guide", publisher: "Seoul Tourism Organization", title: "K-POP DEMON HUNTERS: Discovering Seoul Through the Movie’s Real-Life Locations", url: "https://english.visitseoul.net/editorspicks/k-pop-demon-hunters-yeonghwa-sog-silje-baegyeongjireul-ddara-ddeonaneun-seoulyeohaeng/ENN1s2oyv", sourceTier: "A", sourceType: "filming", supports: ["Naksan Park scene", "N Seoul Tower", "Seoul route context"], accessedAt: "2026-12-20", language: "en" },
    { id: "nseoul-ops", publisher: "Seoul Tourism Organization", title: "N Seoul Tower", url: "https://english.visitseoul.net/attractions/Namsan-Seoul-Tower/ENP000036", sourceTier: "A", sourceType: "place-operations", supports: ["hours", "transit", "admission model"], accessedAt: "2026-12-20", language: "en" },
    { id: "naksan-ops", publisher: "Seoul Tourism Organization", title: "Naksan Park", url: "https://english.visitseoul.net/nature/Naksan-Park/ENP003700", sourceTier: "A", sourceType: "place-operations", supports: ["24-hour park access", "free admission", "transit"], accessedAt: "2026-12-20", language: "en" },
    { id: "bukchon-ops", publisher: "Seoul Tourism Organization", title: "Bukchon Hanok Village", url: "https://english.visitseoul.net/attractions/Bukchon-Hanok-Village/ENP000261", sourceTier: "A", sourceType: "place-operations", supports: ["restricted hours", "resident etiquette", "transit"], accessedAt: CHECKED_AT, language: "en" },
  ],
  tripCuts: {
    "stage-light": [
      { timeLabel: "LATE AFTERNOON", title: "Namsan Park approach", note: "Walk or ride up while the city is still readable in daylight." },
      { timeLabel: "BLUE HOUR", title: "N Seoul Tower plaza", note: "See the real tower before the lights turn it into a screen icon." },
      { timeLabel: "AFTER DARK", title: "Free terrace or observatory", note: "Choose the free view or a ticketed 360-degree finish." },
    ],
    "old-walls": [
      { timeLabel: "MORNING", title: "Bukchon public lanes", note: "Enter during the permitted window and keep residential streets quiet." },
      { timeLabel: "MIDDAY", title: "Craft or cultural stop", note: "Put spending into a public shop or workshop instead of a doorway photo." },
      { timeLabel: "LATE AFTERNOON", title: "Naksan fortress wall", note: "Let the city widen as the route becomes a real walk." },
    ],
  },
  culturalActions: [
    { title: "The stadium is animation", context: "The tower is real, while the vast performance venue around it is not.", action: "Visit for scale and skyline rather than searching for a nonexistent arena." },
    { title: "Bukchon is home first", context: "The film’s hanok language points toward a neighborhood with active resident protections.", action: "Use the 10:00–17:00 window, stay quiet and keep cameras away from interiors." },
    { title: "Old walls still move people", context: "Naksan is a public route used for exercise, commuting and night walks.", action: "Pause only where the path has room." },
  ],
  realityChecks: [
    { label: "N Seoul Tower performance setting", status: "Netflix confirms the setting. The stadium is fictional.", state: "confirmed" },
    { label: "Naksan Park scene connection", status: "Confirmed by Seoul Tourism", state: "confirmed" },
    { label: "Bukchon route", status: "Official film context; strict resident-protection hours apply", state: "confirmed" },
    { label: "K-SPOT on-site visit", status: "Not yet conducted", state: "editorial" },
  ],
  seo: { title: "KPop Demon Hunters Seoul Locations — Namsan, Naksan and Bukchon", description: "Choose a stage-light or old-walls Seoul route with confirmed KPop Demon Hunters connections and current visitor rules.", keywords: ["KPop Demon Hunters Seoul locations", "N Seoul Tower KPop Demon Hunters", "Naksan Park KPop Demon Hunters"] },
});

const queenOfTears = makeLens({
  slug: "queen-of-tears",
  title: "Queen of Tears — Behind the Glass and the Garden",
  originalTitle: "눈물의 여왕",
  placeLabel: "Seoul",
  editionLabel: "KOREA THROUGH THE SCREEN · SEOUL 04",
  proposition: "Choose what you want to look past in the Queens world.",
  heroIntro: "The drama builds wealth through glass, stone and distance. Its strongest public locations let you compare spectacle with the quiet spaces where the family image begins to crack.",
  heroMediaId: "the-hyundai-seoul",
  secondaryMediaId: "korean-stone-art-museum",
  mediaFocus: { hero: "50% 46%", secondary: "50% 48%" },
  fieldNoteTitle: "POLISH OUTSIDE\nPRESSURE WITHIN",
  fieldNoteTags: "MARRIAGE · FAMILY · SCALE",
  collageNoteTitle: "Glass kingdom.\nStone guardians.",
  collageNoteTags: "YEOUIDO · SEONGBUK",
  mediaFlag: "TWO SEOUL WORLDS",
  stampLabel: "SEL",
  stampRoute: "GLASS TO STONE",
  choiceTitle: "Which side of their world held your attention?",
  choiceHelp: "Choose public grandeur in Yeouido or the quieter family façade in Seongbuk-dong.",
  thesisTitle: "Luxury is the surface; distance is the story.",
  experienceTitle: "Two confirmed places, each carrying a different kind of power.",
  tripCutTitle: "Let one address hold the day’s emotional register.",
  tripCutIntro: "These locations sit across Seoul; each works better as its own half day than as a rushed checklist.",
  actionTitle: "Look at how space performs status.",
  actionHelp: "The useful souvenir is an eye for architecture, gardens and access—not a doorway imitation.",
  nextTitle: "Carry the contrast, then choose your next Seoul story.",
  dek: "Grand city polish set against intimate family choices.",
  lensThesis: ["The department store turns abundance into public theatre; the museum makes inherited power feel private and still.", "Treat them as two readings of the drama rather than two pins that must fit one afternoon."],
  moments: [
    { title: "Queens Department Store in daylight", spoilerLabel: "Light context", context: "The Hyundai Seoul stands in for the retail empire where Hae-in’s authority is made visible.", whyItStays: "A real public mall becomes a near-future palace without needing a constructed set.", reality: "The mall is open to the public, but pop-ups and internal displays change constantly." },
    { title: "A mansion made from a museum", spoilerLabel: "Light context", context: "The Korean Stone Art Museum appears as the Queens family residence.", whyItStays: "Stone guardians and the hillside garden make family power feel inherited rather than merely expensive.", reality: "It is a museum with exhibitions, tickets and changing hours—not a preserved drama home." },
  ],
  choices: [
    { id: "glass-kingdom", number: "01", label: "Glass Kingdom", eyebrow: "READ THE PUBLIC IMAGE", feeling: "The world Hae-in commands", promise: "See how light, retail and indoor landscape turn a department store into corporate mythology.", cue: "ARCHITECTURE · RETAIL · YEOUIDO", signals: ["city", "design", "energy"], experienceIds: ["qot-hyundai"], durationLabel: "3–4 hours", choiceNote: "An indoor route with flexible weather and food options.", routeSummary: "The Hyundai Seoul → Yeouido riverside", isPrimary: true },
    { id: "stone-house", number: "02", label: "Stone House", eyebrow: "READ THE FAMILY FACADE", feeling: "The home that never feels simple", promise: "Trade retail scale for a museum garden where guardians, skyline and silence carry the family image.", cue: "STONE · GARDEN · SEONGBUK", signals: ["family", "art", "reflection"], experienceIds: ["qot-stone"], durationLabel: "2–3 hours", choiceNote: "A quieter museum-led half day.", routeSummary: "Museum Wave / Korean Stone Art Museum → Seongbuk-dong", isPrimary: false },
  ],
  experiences: [
    { id: "qot-hyundai", placeSlug: "the-hyundai-seoul", connectionType: "exact", evidenceIds: ["qot-soulspot", "hyundai-ops"], badge: "Confirmed filming location", contextLabel: "QUEENS DEPARTMENT STORE", whyHere: "The atrium, indoor garden and waterfall make corporate luxury publicly walkable.", screenContext: "Official tourism sources identify The Hyundai Seoul as the drama’s Queens Department Store.", travelerDecision: "Go for the architecture and public interiors; let current shops and exhibitions be part of the real visit.", visitDecisions: ["Retail hours differ from restaurant hours.", "Pop-ups and photo zones rotate; do not promise a specific display.", "Yeouido and Yeouinaru stations both provide useful approaches."], isOptional: false },
    { id: "qot-stone", placeSlug: "korean-stone-art-museum", connectionType: "exact", evidenceIds: ["qot-stone-screen", "qot-stone-ops"], badge: "Confirmed filming location", contextLabel: "QUEENS FAMILY RESIDENCE", whyHere: "The museum’s stone collection, garden and city outlook supply the family estate’s guarded calm.", screenContext: "Seoul Tourism identifies the museum as the Queens family residence in the drama.", travelerDecision: "Visit it as a museum first. Check the current exhibition, ticket and opening day before climbing Seongbuk-dong.", visitDecisions: ["The institution is now presented as Museum Wave in current listings.", "Hours and exhibition access can change; confirm on the museum channel.", "Use the bus or taxi for the steep final approach."], isOptional: false },
  ],
  placeSeeds: [
    { slug: "the-hyundai-seoul", sourceIds: ["qot-soulspot", "hyundai-ops"], facts: [
      { kind: "hours", label: "Retail hours", value: "Monday–Thursday 10:30–20:00; Friday–Sunday 10:30–20:30", sourceId: "hyundai-ops", volatility: "high" },
      { kind: "hours", label: "Restaurant hours", value: "Listed separately to 22:00", sourceId: "hyundai-ops", volatility: "high" },
      { kind: "transit", label: "Public transport", value: "Yeouinaru Station Exit 1 (about 312 m); underground links also connect from Yeouido", sourceId: "hyundai-ops", volatility: "medium" },
    ] },
    { slug: "korean-stone-art-museum", sourceIds: ["qot-stone-screen", "qot-stone-ops"], visitability: "dynamic", facts: [
      { kind: "hours", label: "Visit planning", value: "Current exhibitions and hours change; confirm with Museum Wave before travel", sourceId: "qot-stone-ops", volatility: "high" },
      { kind: "admission", label: "Admission", value: "Ticketed; price depends on the current exhibition", sourceId: "qot-stone-ops", volatility: "high" },
      { kind: "transit", label: "Public transport", value: "Hansung University Station Exit 6, then Seongbuk Bus 02", sourceId: "qot-stone-ops", volatility: "medium" },
    ] },
  ],
  evidence: [
    { id: "qot-soulspot", publisher: "Seoul Metropolitan Government", title: "SOUL SPOT · The Hyundai Seoul", url: "https://soulspot.co.kr/en/hyundai-seoul/", sourceTier: "A", sourceType: "filming", supports: ["Queen of Tears department store"], accessedAt: "2026-12-20", language: "en" },
    { id: "qot-stone-screen", publisher: "Seoul Metropolitan Government", title: "SOUL SPOT · Korean Stone Art Museum", url: "https://soulspot.co.kr/en/stone-museum/", sourceTier: "A", sourceType: "filming", supports: ["Queen of Tears museum location"], accessedAt: "2026-12-20", language: "en" },
    { id: "hyundai-ops", publisher: "Seoul Tourism Organization", title: "The Hyundai Seoul", url: "https://english.visitseoul.net/shopping/The-Hyundai-Seoul/ENP037170", sourceTier: "A", sourceType: "place-operations", supports: ["hours", "address", "transit"], accessedAt: CHECKED_AT, language: "en" },
    { id: "qot-stone-ops", publisher: "Seoul Tourism Organization", title: "Korean Stone Art Museum / Museum Wave", url: "https://english.visitseoul.net/partners-en/goSeoulNewsletter/13961/ENB013961?curPage=2", sourceTier: "A", sourceType: "place-operations", supports: ["residence connection", "museum context", "hours subject to current listing"], accessedAt: CHECKED_AT, language: "en" },
  ],
  tripCuts: {
    "glass-kingdom": [
      { timeLabel: "LATE MORNING", title: "The Hyundai Seoul atrium", note: "Read the building from the open floors before entering the retail loop." },
      { timeLabel: "LUNCH", title: "Food hall or restaurant floor", note: "Make the real department store part of the day rather than a photo shell." },
      { timeLabel: "AFTERNOON", title: "Yeouido riverside", note: "Leave corporate interiors for a public river horizon." },
    ],
    "stone-house": [
      { timeLabel: "OPENING SLOT", title: "Museum Wave", note: "Begin only after confirming the current exhibition and entry window." },
      { timeLabel: "SLOW MIDDLE", title: "Stone collection and garden", note: "Look for how guardians and landscape shape the drama’s family façade." },
      { timeLabel: "AFTERWARD", title: "Seongbuk-dong descent", note: "Finish in public streets and cafés rather than lingering at private gates." },
    ],
  },
  culturalActions: [
    { title: "A mall can be scenography", context: "The Hyundai’s atrium turns circulation, plants and daylight into corporate theatre.", action: "Look upward and across floors before treating the visit as shopping." },
    { title: "The mansion is a museum", context: "The family residence is built from a real collection and public cultural institution.", action: "Give the objects their own meaning beyond the drama frame." },
    { title: "Displays change", context: "Retail pop-ups and museum exhibitions are temporary by design.", action: "Promise the architecture and verified connection, not a frozen interior." },
  ],
  realityChecks: [
    { label: "The Hyundai Seoul as Queens Department Store", status: "Confirmed by official tourism sources", state: "confirmed" },
    { label: "Korean Stone Art Museum as family residence", status: "Confirmed by Seoul Tourism", state: "confirmed" },
    { label: "Aston House and Aqua Planet", status: "Excluded from this edit pending an equally strong current visitor check", state: "not-confirmed" },
    { label: "K-SPOT on-site visit", status: "Not yet conducted", state: "editorial" },
  ],
  seo: { title: "Queen of Tears Seoul Locations — The Hyundai Seoul and Museum Wave", description: "Choose the glass kingdom or stone house behind Queen of Tears, with confirmed filming evidence and current visitor planning notes.", keywords: ["Queen of Tears filming locations", "The Hyundai Seoul Queen of Tears", "Korean Stone Art Museum Queen of Tears"] },
});

const lovelyRunner = makeLens({
  slug: "lovely-runner",
  title: "Lovely Runner — The Suwon That Holds Time",
  originalTitle: "선재 업고 튀어",
  placeLabel: "Suwon",
  editionLabel: "KOREA THROUGH THE SCREEN · SUWON 01",
  proposition: "Choose the memory you want Suwon to hold.",
  heroIntro: "The drama’s time slips feel believable because its romance lives in walkable streets, a working stream and fortress walls that already carry several eras at once.",
  heroMediaId: "hwahongmun-gate",
  mediaFocus: { hero: "50% 48%" },
  fieldNoteTitle: "ONE WALK\nSEVERAL TIMES",
  fieldNoteTags: "YOUTH · MEMORY · FORTRESS",
  collageNoteTitle: "Run the scene.\nKeep the walk.",
  collageNoteTags: "HWAHONGMUN · HAENGGUNG",
  mediaFlag: "790 M · OFFICIAL WALK",
  stampLabel: "SWN",
  stampRoute: "SCENE TO STREET",
  choiceTitle: "Did you keep the confession or the everyday summer?",
  choiceHelp: "Stay close to Hwahongmun for the emotional frame, or let Haenggung-dong turn it into a neighborhood day.",
  thesisTitle: "Time travel begins with a street that still feels lived in.",
  experienceTitle: "A compact official route with two distinct ways to feel it.",
  tripCutTitle: "The whole choice fits inside one honest walk.",
  tripCutIntro: "The official course is about 790 metres; spend the saved transit time on the street itself.",
  actionTitle: "Recreate lightly; notice what kept moving.",
  actionHelp: "The strongest Lovely Runner route is also a stream path, café quarter and heritage site.",
  nextTitle: "Keep the feeling without freezing Suwon in 2008.",
  dek: "Youthful streets, remembered time and a day-trip kind of romance.",
  lensThesis: ["Suwon’s fortress edge lets the drama move between remembered youth and the present without changing cities.", "The emotional landmark is the bridge in front of Hwahongmun—not the similarly named Hwaseomun."],
  moments: [
    { title: "The confession by the water gate", spoilerLabel: "Light context", context: "The bridge in front of Hwahongmun is identified in the official route as the confession setting.", whyItStays: "A small public crossing carries the scene because water, wall and evening light do the rest.", reality: "The bridge remains a shared pedestrian space; the exact scene does not justify blocking it." },
    { title: "An ordinary date through Haenggung-dong", spoilerLabel: "Light context", context: "Haengnidan Street and the mural village appear as date and school-route settings.", whyItStays: "The romance is built from repeated everyday movement rather than a single monument.", reality: "Shop hours vary and several recognizable exteriors remain private or commercial premises." },
  ],
  choices: [
    { id: "confession-water", number: "01", label: "Confession by Water", eyebrow: "HOLD THE MOMENT", feeling: "The scene that stops time", promise: "Stay with Hwahongmun, the stream and the pavilion instead of racing through every pin.", cue: "WATER GATE · EVENING · ROMANCE", signals: ["romance", "water", "heritage"], experienceIds: ["lr-hwahongmun"], durationLabel: "2–3 hours", choiceNote: "A focused golden-hour route.", routeSummary: "Hwahongmun → bridge → Banghwasuryujeong", isPrimary: true },
    { id: "everyday-summer", number: "02", label: "Everyday Summer", eyebrow: "WALK THEIR ROUTINE", feeling: "The streets where youth keeps moving", promise: "Follow the date street and mural lanes, then let cafés and local shops bring the neighborhood into the present.", cue: "HAENGNIDAN · ALLEYS · DAYLIGHT", signals: ["youth", "nostalgia", "walking"], experienceIds: ["lr-haenggung", "lr-hwahongmun"], durationLabel: "4–5 hours", choiceNote: "A fuller neighborhood day with the emotional stop at the end.", routeSummary: "Haengnidan Street → Mural Village → Hwahongmun", isPrimary: false },
  ],
  experiences: [
    { id: "lr-hwahongmun", placeSlug: "hwahongmun-gate", connectionType: "exact", evidenceIds: ["lr-official-walk"], badge: "Confirmed filming location", contextLabel: "CONFESSION · WATER GATE", whyHere: "The seven arches and stream turn a small bridge scene into the route’s emotional center.", screenContext: "VISITKOREA identifies the bridge in front of Hwahongmun as the place where Sun-jae confessed to Sol.", travelerDecision: "Arrive before evening illumination, then continue to the nearby pavilion instead of staging a long shoot on the crossing.", visitDecisions: ["The outdoor gate and stream path are publicly accessible.", "Fortress facilities may keep separate hours from the open path.", "Wet weather can make stream-side stones slippery."], isOptional: false, imageSlug: "hwahongmun-gate" },
    { id: "lr-haenggung", placeSlug: "haenggung-dong-streets", connectionType: "exact", evidenceIds: ["lr-official-walk", "lr-suwon-guide"], badge: "Official route district", contextLabel: "DATE STREET · SCHOOL ROUTE", whyHere: "Haengnidan Street and the mural lanes hold the drama’s repeated everyday movement.", screenContext: "The official Lovely Runner walk connects Haengnidan Street, Haenggung-dong Mural Village, Hwahongmun and Banghwasuryujeong.", travelerDecision: "Use the official short route as a spine and choose one café or shop, rather than treating every private façade as a set.", visitDecisions: ["Business hours vary by shop.", "Some recognizable buildings are active homes or businesses.", "The official route is approximately 790 m."], isOptional: false },
  ],
  placeSeeds: [
    { slug: "hwahongmun-gate", sourceIds: ["lr-official-walk"], facts: [
      { kind: "hours", label: "Outdoor access", value: "The gate exterior and stream walk are open public space; attached heritage facilities may keep separate hours", sourceId: "lr-official-walk", volatility: "medium" },
      { kind: "admission", label: "Outdoor route", value: "Free", sourceId: "lr-official-walk", volatility: "low" },
      { kind: "transit", label: "Route context", value: "Part of the official 790 m Haenggung-dong walking course", sourceId: "lr-official-walk", volatility: "low" },
    ] },
    { slug: "haenggung-dong-streets", sourceIds: ["lr-official-walk", "lr-suwon-guide"], facts: [
      { kind: "hours", label: "Area access", value: "Public streets remain open; cafés, shops and individual attractions set their own hours", sourceId: "lr-suwon-guide", volatility: "high" },
      { kind: "transit", label: "Starting point", value: "Begin around Haengnidan Street and continue on foot toward Hwahongmun", sourceId: "lr-official-walk", volatility: "medium" },
    ] },
  ],
  evidence: [
    { id: "lr-official-walk", publisher: "Korea Tourism Organization", title: "Suwon Haenggung-dong Walk: Lovely Runner", url: "https://english.visitkorea.or.kr/svc/whereToGo/hdrdslt/hdrdsltView.do?crsSn=564819", sourceTier: "A", sourceType: "filming", supports: ["Hwahongmun confession bridge", "Haengnidan date setting", "mural village school route", "790 m course"], accessedAt: CHECKED_AT, language: "en" },
    { id: "lr-suwon-guide", publisher: "Korea Tourism Organization", title: "Ride, Stroll, Pedal & Soar: The Ultimate Ways to Enjoy Suwon", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=219&vcontsId=248032", sourceTier: "A", sourceType: "place-operations", supports: ["Haengnidan Street area", "shop hours vary", "Lovely Runner context"], accessedAt: CHECKED_AT, language: "en" },
  ],
  tripCuts: {
    "confession-water": [
      { timeLabel: "LATE AFTERNOON", title: "Suwoncheon approach", note: "Follow the stream until Hwahongmun’s seven arches come into view." },
      { timeLabel: "GOLDEN HOUR", title: "Bridge in front of Hwahongmun", note: "Keep the scene recreation brief and leave room for walkers." },
      { timeLabel: "BLUE HOUR", title: "Banghwasuryujeong", note: "End with the pavilion and pond rather than another distant pin." },
    ],
    "everyday-summer": [
      { timeLabel: "LATE MORNING", title: "Haengnidan Street", note: "Begin where the date route meets present-day cafés and shops." },
      { timeLabel: "AFTERNOON", title: "Haenggung-dong Mural Village", note: "Walk the school-route texture without treating homes as props." },
      { timeLabel: "EVENING", title: "Hwahongmun", note: "Let the confirmed confession location close the day." },
    ],
  },
  culturalActions: [
    { title: "Name the right gate", context: "The official guide places the confession at the bridge in front of Hwahongmun.", action: "Use Hwahongmun in the route and retire the mistaken Hwaseomun bridge label." },
    { title: "A short route can feel fuller", context: "The confirmed walk is compact enough to notice the transitions between street, stream and wall.", action: "Spend time instead of adding distant stops." },
    { title: "Youthful does not mean frozen", context: "Haenggung-dong’s shops and residents continue to change the district.", action: "Let present-day Suwon appear in the photos too." },
  ],
  realityChecks: [
    { label: "Hwahongmun confession bridge", status: "Confirmed by KTO official Lovely Runner route", state: "confirmed" },
    { label: "Haenggung-dong date and school route", status: "Confirmed by KTO", state: "confirmed" },
    { label: "Hwaseomun Pedestrian Bridge label", status: "Removed from this Lens as a location-name error", state: "not-confirmed" },
    { label: "K-SPOT on-site visit", status: "Not yet conducted", state: "editorial" },
  ],
  seo: { title: "Lovely Runner Suwon Locations — Hwahongmun and Haenggung-dong", description: "Walk the official Lovely Runner route in Suwon with the correct Hwahongmun confession location and a title-specific day plan.", keywords: ["Lovely Runner filming locations", "Hwahongmun Lovely Runner", "Haenggung-dong Lovely Runner"] },
});

const welcomeToSamdalri = makeLens({
  slug: "welcome-to-samdal-ri",
  title: "Welcome to Samdal-ri — The Island That Lets You Return",
  originalTitle: "웰컴투 삼달리",
  placeLabel: "Jeju",
  editionLabel: "KOREA THROUGH THE SCREEN · JEJU 02",
  proposition: "Choose the Jeju pace that brings you back to yourself.",
  heroIntro: "This homecoming story moves between forest shade, temple stillness and a west-coast horizon. The choice is about pace and direction, not collecting all fifteen official locations.",
  heroMediaId: "andol-oreum-secret-forest",
  secondaryMediaId: "sinchang-windmill-coastal-road",
  mediaFocus: { hero: "50% 56%", secondary: "50% 52%" },
  fieldNoteTitle: "RETURN SLOWLY\nLET JEJU ANSWER",
  fieldNoteTags: "HOMECOMING · WEATHER · FAMILY",
  collageNoteTitle: "Forest inward.\nSunset outward.",
  collageNoteTags: "GUJWA · HALLASAN · WEST COAST",
  mediaFlag: "ONE SIDE OF THE ISLAND",
  stampLabel: "JEJ",
  stampRoute: "RETURN TO COAST",
  choiceTitle: "Did the quiet forest or the open coast call you back?",
  choiceHelp: "Stay east and inward with forest and temple, or let one west-coast sunset hold the day.",
  thesisTitle: "Homecoming is a change of pace before it is a destination.",
  experienceTitle: "Three confirmed Jeju locations, grouped into routes that respect island distance.",
  tripCutTitle: "Do one side of Jeju well.",
  tripCutIntro: "The screen compresses the island. Your day should not.",
  actionTitle: "Let weather and worship set the rules.",
  actionHelp: "A private forest, active temple and exposed coast each ask for a different kind of attention.",
  nextTitle: "Choose another island story only after this coast has had time.",
  dek: "A return home through wind, village ties and the pace of the island.",
  lensThesis: ["The drama’s healing comes from returning to relationships, not escaping into empty scenery.", "Build either an east-and-inland day or a west-coast sunset; crossing between both weakens the feeling and the logistics."],
  moments: [
    { title: "A camera finds its purpose again", spoilerLabel: "Light context", context: "Andol Oreum Secret Forest appears when Sam-dal photographs a couple and rediscovers satisfaction in the work.", whyItStays: "The forest turns looking into an act of recovery.", reality: "The forest is a private attraction; access and fees need a live check." },
    { title: "Eight years written into the wind", spoilerLabel: "Light context", context: "Sinchang Windmill Coastal Road appears when Sam-dal recognizes Yong-pil’s constancy.", whyItStays: "The exposed coast makes time feel physical.", reality: "Wind and weather can be stronger than the romantic frame suggests." },
  ],
  choices: [
    { id: "forest-return", number: "01", label: "Forest Return", eyebrow: "TURN INWARD", feeling: "The quiet that gives the work back", promise: "Pair the Secret Forest with Gwaneumsa and let shade, ritual and slower attention shape the day.", cue: "FOREST · TEMPLE · STILLNESS", signals: ["healing", "forest", "reflection"], experienceIds: ["samdal-forest", "samdal-temple"], durationLabel: "5–6 hours", choiceNote: "An east-and-inland route best handled by car.", routeSummary: "Andol Oreum Secret Forest → Gwaneumsa", isPrimary: true },
    { id: "wind-return", number: "02", label: "Wind Return", eyebrow: "LOOK OUTWARD", feeling: "The coast that keeps the promise", promise: "Give the western horizon the whole ending and let turbines, tide and sunset carry the scene.", cue: "WIND · WEST COAST · SUNSET", signals: ["coast", "romance", "weather"], experienceIds: ["samdal-sinchang"], durationLabel: "3–4 hours", choiceNote: "A late-afternoon coast route with weather flexibility.", routeSummary: "West-coast drive → Sinchang walkway → sunset", isPrimary: false },
  ],
  experiences: [
    { id: "samdal-forest", placeSlug: "andol-oreum-secret-forest", connectionType: "exact", evidenceIds: ["samdal-visitjeju", "samdal-secret-ops"], badge: "Confirmed · Episode 10", contextLabel: "PHOTOGRAPHY · RECOVERY", whyHere: "The straight trees and controlled light make the act of looking central to the route.", screenContext: "Visit Jeju identifies the Secret Forest as the Episode 10 location where Sam-dal photographs a couple.", travelerDecision: "Treat it as a private attraction: check same-day closure notices and do not promise uninterrupted portrait access.", visitDecisions: ["Rental car or taxi is the practical approach.", "Listed hours are 09:00–18:30 daily; closures are announced through the venue’s official Instagram.", "There is no dedicated car park, so follow current roadside parking guidance."], isOptional: false },
    { id: "samdal-temple", placeSlug: "gwaneumsa-temple", connectionType: "exact", evidenceIds: ["samdal-visitjeju", "samdal-gwaneumsa-ops"], badge: "Confirmed · Episode 14", contextLabel: "BLESSING · ACTIVE TEMPLE", whyHere: "The temple carries the family’s change of heart without turning it into spectacle.", screenContext: "Visit Jeju identifies Gwaneumsa as the Episode 14 place where Sam-dal tells Sang-tae she will keep loving Yong-pil.", travelerDecision: "Visit as a worship space first, keep voices low and separate the temple grounds from the Hallasan trail commitment.", visitDecisions: ["The temple is open year round and general admission is free; paid programs are separate.", "Dress and photograph with restraint.", "Trail access has different reservation, weather and cut-off rules."], isOptional: false, imageSlug: "gwaneumsa-temple" },
    { id: "samdal-sinchang", placeSlug: "sinchang-windmill-coastal-road", connectionType: "exact", evidenceIds: ["samdal-visitjeju"], badge: "Confirmed · Episode 13", contextLabel: "WEST COAST · CONSTANCY", whyHere: "The long turbine line turns an emotional realization into a landscape with duration.", screenContext: "Visit Jeju identifies Sinchang Windmill Coastal Road as the Episode 13 setting where Sam-dal recognizes Yong-pil’s unchanged love.", travelerDecision: "Anchor the visit around weather and sunset, then keep the rest of the west-coast day loose.", visitDecisions: ["The public coastal route is free.", "Strong wind and spray can close or sour exposed sections.", "Driving is the most practical way to protect the sunset window."], isOptional: false },
  ],
  placeSeeds: [
    { slug: "andol-oreum-secret-forest", sourceIds: ["samdal-visitjeju", "samdal-secret-ops"], visitability: "dynamic", facts: [
      { kind: "hours", label: "Current hours", value: "Daily 09:00–18:30; check the venue’s official Instagram for closure notices", sourceId: "samdal-secret-ops", volatility: "high" },
      { kind: "admission", label: "Entry", value: "Private attraction with a fee; confirm the current price before travel", sourceId: "samdal-secret-ops", volatility: "high" },
      { kind: "transit", label: "Parking", value: "No dedicated lot; follow the current roadside parking guidance", sourceId: "samdal-secret-ops", volatility: "high" },
    ] },
    { slug: "gwaneumsa-temple", sourceIds: ["samdal-visitjeju", "samdal-gwaneumsa-ops"], facts: [
      { kind: "hours", label: "Opening", value: "Open year round", sourceId: "samdal-gwaneumsa-ops", volatility: "medium" },
      { kind: "admission", label: "Temple grounds", value: "General admission free; temple-stay and experience programs are separate", sourceId: "samdal-gwaneumsa-ops", volatility: "medium" },
      { kind: "closure", label: "Important distinction", value: "Hallasan Gwaneumsa trail access follows separate reservation, weather and cut-off rules", sourceId: "samdal-visitjeju", volatility: "high" },
    ] },
    { slug: "sinchang-windmill-coastal-road", sourceIds: ["samdal-visitjeju"], facts: [
      { kind: "hours", label: "Outdoor access", value: "Open public coast; use daylight and weather conditions as the real operating window", sourceId: "samdal-visitjeju", volatility: "high" },
      { kind: "admission", label: "Admission", value: "Free", sourceId: "samdal-visitjeju", volatility: "low" },
    ] },
  ],
  evidence: [
    { id: "samdal-visitjeju", publisher: "Jeju Tourism Organization", title: "K-drama filming location: Welcome to Samdal-ri", url: "https://www.visitjeju.net/en/themtour/view?contentsid=CNTS_300000000012949&menuId=DOM_000004000000000221", sourceTier: "A", sourceType: "filming", supports: ["Andol Oreum Secret Forest Episode 10", "Gwaneumsa Episode 14", "Sinchang Windmill Coastal Road Episode 13", "addresses"], accessedAt: CHECKED_AT, language: "en" },
    { id: "samdal-secret-ops", publisher: "Jeju Tourism Organization", title: "Secret Forest at Andol Oreum", url: "https://m.visitjeju.net/en/detail/view?contentsid=CNTS_300000000013240", sourceTier: "A", sourceType: "place-operations", supports: ["09:00–18:30 daily hours", "closure notices", "parking guidance"], accessedAt: CHECKED_AT, language: "en" },
    { id: "samdal-gwaneumsa-ops", publisher: "Korea Tourism Organization", title: "Gwaneumsa Temple (Jeju)", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=90109", sourceTier: "A", sourceType: "place-operations", supports: ["open year round", "free general admission", "parking"], accessedAt: CHECKED_AT, language: "en" },
  ],
  tripCuts: {
    "forest-return": [
      { timeLabel: "LATE MORNING", title: "Andol Oreum Secret Forest", note: "Enter only after confirming the private attraction’s current access." },
      { timeLabel: "LUNCH", title: "Songdang or Jeju City edge", note: "Pause before changing the emotional register of the route." },
      { timeLabel: "AFTERNOON", title: "Gwaneumsa", note: "Arrive as a temple visitor, not as a scene director." },
    ],
    "wind-return": [
      { timeLabel: "LATE AFTERNOON", title: "West-coast approach", note: "Check cloud, wind and sunset before committing to the long drive." },
      { timeLabel: "GOLDEN HOUR", title: "Sinchang coastal walkway", note: "Walk only as far as conditions feel comfortable." },
      { timeLabel: "SUNSET", title: "Turbines and horizon", note: "Let the light finish the route; no extra cross-island stop needed." },
    ],
  },
  culturalActions: [
    { title: "Private forest, public expectation", context: "Popularity can make a small managed forest feel like an unlimited photo studio.", action: "Confirm entry and share the path." },
    { title: "Temple before filming location", context: "Gwaneumsa remains an active Buddhist space.", action: "Let worship, dress and photography etiquette lead." },
    { title: "Weather writes the schedule", context: "The west coast’s wind creates the image and can also cancel it.", action: "Keep a flexible sunset plan." },
  ],
  realityChecks: [
    { label: "Secret Forest Episode 10", status: "Confirmed by Visit Jeju", state: "confirmed" },
    { label: "Gwaneumsa Episode 14", status: "Confirmed by Visit Jeju", state: "confirmed" },
    { label: "Sinchang coast Episode 13", status: "Confirmed by Visit Jeju", state: "confirmed" },
    { label: "Mangjangpo Port", status: "Excluded because it is absent from the official 15-location list used here", state: "not-confirmed" },
  ],
  seo: { title: "Welcome to Samdal-ri Jeju Locations — Forest or West Coast", description: "Choose a forest-and-temple or west-coast Welcome to Samdal-ri route using confirmed Visit Jeju filming locations.", keywords: ["Welcome to Samdal-ri filming locations", "Andol Oreum Secret Forest", "Sinchang Windmill Coastal Road"] },
});

const ourBlues = makeLens({
  slug: "our-blues",
  title: "Our Blues — One Island, Many Working Lives",
  originalTitle: "우리들의 블루스",
  placeLabel: "Jeju",
  editionLabel: "KOREA THROUGH THE SCREEN · JEJU 03",
  proposition: "Choose the Jeju rhythm you are ready to respect.",
  heroIntro: "The series makes Jeju intimate through work: stalls opening on a five-day cycle, shallow water holding new affection, and neighbors who cannot edit one another out.",
  heroMediaId: "goseong-five-day-market",
  secondaryMediaId: "geumneung-beach",
  mediaFocus: { hero: "50% 48%", secondary: "50% 56%" },
  fieldNoteTitle: "THE ISLAND\nWORKS TOGETHER",
  fieldNoteTags: "MARKET · HAENYEO · NEIGHBORS",
  collageNoteTitle: "Market voices.\nShallow sea.",
  collageNoteTags: "GOSEONG · GEUMNEUNG",
  mediaFlag: "EAST OR WEST · NOT BOTH",
  stampLabel: "JEJ",
  stampRoute: "WORK TO WATER",
  choiceTitle: "Did the market voices or the quiet water stay with you?",
  choiceHelp: "Let the calendar choose the east-market day, or slow down on the west-coast beach.",
  thesisTitle: "The island feels real when work comes before scenery.",
  experienceTitle: "Two exact connections on opposite sides of Jeju.",
  tripCutTitle: "Follow one community rhythm for the day.",
  tripCutIntro: "Goseong and Geumneung sit far apart; each deserves its own side of the island.",
  actionTitle: "Watch the work without directing it.",
  actionHelp: "Market vendors and haenyeo are people at work, not cast members waiting for a visitor.",
  nextTitle: "Let one ordinary Jeju day be enough.",
  dek: "Several lives sharing one sea, one market and unfinished conversations.",
  lensThesis: ["Our Blues refuses a single protagonist, and its Jeju works the same way: every public place belongs to overlapping lives.", "Choose the market by its real calendar or the beach by tide and weather—not by an imagined set schedule."],
  moments: [
    { title: "Vegetables, debt and recognition", spoilerLabel: "Light context", context: "Goseong Fifth-day Market appears as the place where several characters sell produce and carry everyday pressure in public.", whyItStays: "The market turns community into repeated work rather than a slogan.", reality: "The full market operates only on dates ending in 4 and 9." },
    { title: "Affection in shallow water", spoilerLabel: "Light context", context: "Geumneung Beach is identified as the sea where Yeong-ok and Jeong-joon’s relationship develops.", whyItStays: "The calm-looking water holds vulnerability, work and distance at once.", reality: "Swimming conditions, tide and seasonal safety rules remain live variables." },
  ],
  choices: [
    { id: "market-day", number: "01", label: "Market Day", eyebrow: "FOLLOW THE WORK", feeling: "Jeju where everyone knows the price", promise: "Go when the market is truly open and let food, produce and repeated local routines lead.", cue: "DATES 4 & 9 · EAST JEJU · MORNING", signals: ["community", "work", "food"], experienceIds: ["blues-market"], durationLabel: "3–4 hours", choiceNote: "Calendar-locked; build the day only on a valid market date.", routeSummary: "Goseong Fifth-day Market → nearby Seongsan lunch", isPrimary: true },
    { id: "shallow-sea", number: "02", label: "Shallow Sea", eyebrow: "FOLLOW THE TIDE", feeling: "The coast where feeling arrives slowly", promise: "Use Geumneung’s shallow water and Biyangdo horizon as a pause, not a backdrop to rush through.", cue: "WEST JEJU · TIDE · SUNSET", signals: ["coast", "healing", "romance"], experienceIds: ["blues-geumneung"], durationLabel: "3–5 hours", choiceNote: "Best shaped by tide, season and weather.", routeSummary: "Geumneung Beach → Hallim coast → Biyangdo sunset view", isPrimary: false },
  ],
  experiences: [
    { id: "blues-market", placeSlug: "goseong-five-day-market", connectionType: "exact", evidenceIds: ["blues-kto", "blues-market-source"], badge: "Confirmed filming location", contextLabel: "WORKING MARKET · EAST JEJU", whyHere: "The real five-day market carries the produce, banter and economic pressure that give the ensemble its shared ground.", screenContext: "KTO identifies Goseong Fifth-day Market as a place frequented by the characters and specifically ties it to produce-selling scenes.", travelerDecision: "Schedule around a real market date and spend with vendors; on other dates, choose a different route.", visitDecisions: ["Market dates are 4, 9, 14, 19, 24 and 29.", "Arrive in the morning for the fullest working rhythm.", "Ask before close-up photography of vendors."], isOptional: false },
    { id: "blues-geumneung", placeSlug: "geumneung-beach", connectionType: "exact", evidenceIds: ["blues-kto"], badge: "Confirmed filming location", contextLabel: "YOUNG-OK & JEONG-JOON · WEST JEJU", whyHere: "The shallow sea and Biyangdo view turn a romantic connection into an island-scale pause.", screenContext: "KTO identifies Geumneung Beach as the sea where Yeong-ok and Jeong-joon developed feelings for each other.", travelerDecision: "Choose it for a long coast pause; swim only within seasonal safety guidance and current conditions.", visitDecisions: ["The beach itself is open public coast; swimming operations are seasonal.", "Check tide and wind before planning water time.", "Observe haenyeo work from a respectful distance."], isOptional: false, imageSlug: "geumneung-beach" },
  ],
  placeSeeds: [
    { slug: "goseong-five-day-market", sourceIds: ["blues-kto", "blues-market-source"], visitability: "dynamic", facts: [
      { kind: "hours", label: "Market dates", value: "4, 9, 14, 19, 24 and 29 of each month", sourceId: "blues-market-source", volatility: "medium" },
      { kind: "hours", label: "Market hours", value: "08:00–14:00; individual stalls may finish earlier", sourceId: "blues-market-source", volatility: "high" },
      { kind: "transit", label: "Address", value: "93 Goseongojo-ro, Seongsan-eup, Seogwipo-si", sourceId: "blues-market-source", volatility: "low" },
    ] },
    { slug: "geumneung-beach", sourceIds: ["blues-kto"], facts: [
      { kind: "hours", label: "Coast access", value: "Open public beach; swimming supervision and facilities are seasonal", sourceId: "blues-kto", volatility: "high" },
      { kind: "admission", label: "Admission", value: "Free", sourceId: "blues-kto", volatility: "low" },
    ] },
  ],
  evidence: [
    { id: "blues-kto", publisher: "Korea Tourism Organization", title: "The Real Jeju Presented by Our Blues", url: "https://english.visitkorea.or.kr/svc/whereToGo/hdrdslt/hdrdsltView.do?crsSn=385577&menuSn=217", sourceTier: "A", sourceType: "filming", supports: ["Goseong Fifth-day Market", "Geumneung Beach", "screen context"], accessedAt: CHECKED_AT, language: "en" },
    { id: "blues-market-source", publisher: "Korea Tourism Organization", title: "The Most Favored K-Mise en scène Locations: Traditional Markets", url: "https://english.visitkorea.or.kr/svc/sp/HallyuNew/contentsView.do?dataSetId=76&vcontsId=218435", sourceTier: "A", sourceType: "place-operations", supports: ["market role", "dates ending 4 and 9", "08:00–14:00 hours", "address"], accessedAt: CHECKED_AT, language: "en" },
  ],
  tripCuts: {
    "market-day": [
      { timeLabel: "MORNING", title: "Goseong Fifth-day Market", note: "Enter when the market is fully working, on a date ending in 4 or 9." },
      { timeLabel: "LUNCH", title: "Eat what the market actually offers", note: "Choose one stall or nearby local meal instead of treating the aisles as scenery." },
      { timeLabel: "AFTERNOON", title: "One nearby Seongsan stop", note: "Keep the day on the east side of Jeju." },
    ],
    "shallow-sea": [
      { timeLabel: "AFTERNOON", title: "Geumneung Beach", note: "Read the tide line and choose walking or swimming from current conditions." },
      { timeLabel: "SLOW MIDDLE", title: "Biyangdo horizon", note: "Let the island stay in view without adding a ferry just to complete a list." },
      { timeLabel: "SUNSET", title: "Hallim coast", note: "Finish west; do not cross back east for another drama pin." },
    ],
  },
  culturalActions: [
    { title: "A market has a calendar", context: "The fictional market feeling depends on a real five-day trading cycle.", action: "Go on a 4-or-9 date or choose another plan." },
    { title: "Work is not performance", context: "The series draws power from produce selling and sea labor.", action: "Buy, ask and observe without directing people." },
    { title: "One coast is enough", context: "The east market and west beach are separated by a long island drive.", action: "Keep them as distinct choices." },
  ],
  realityChecks: [
    { label: "Goseong Fifth-day Market", status: "Confirmed; dates ending in 4 and 9", state: "confirmed" },
    { label: "Geumneung Beach relationship setting", status: "Confirmed by KTO", state: "confirmed" },
    { label: "Seasonal swimming access", status: "Dynamic; verify locally", state: "editorial" },
    { label: "K-SPOT on-site visit", status: "Not yet conducted", state: "editorial" },
  ],
  seo: { title: "Our Blues Jeju Locations — Goseong Market or Geumneung Beach", description: "Choose the working market or shallow sea behind Our Blues, with confirmed filming context and practical Jeju timing.", keywords: ["Our Blues filming locations", "Goseong Fifth-day Market", "Geumneung Beach Our Blues"] },
});

const goblin = makeLens({
  slug: "goblin",
  title: "Goblin — The Weather of a Memory",
  originalTitle: "도깨비",
  placeLabel: "Gangwon + Seoul",
  editionLabel: "KOREA THROUGH THE SCREEN · WINTER 01",
  proposition: "Choose the landscape where the memory still feels possible.",
  heroIntro: "The drama’s romance survives in three very different public places: an exposed breakwater, a deep fir avenue and a palace wall folded into the city.",
  heroMediaId: "woljeongsa-fir-forest",
  mediaFocus: { hero: "50% 55%" },
  fieldNoteTitle: "WEATHER MAKES\nTHE MEMORY",
  fieldNoteTags: "SEA · SNOW · STONE WALL",
  collageNoteTitle: "Summon the coast.\nKeep the quiet.",
  collageNoteTags: "GANGNEUNG · PYEONGCHANG · SEOUL",
  mediaFlag: "CHOOSE ONE REGION",
  stampLabel: "WIN",
  stampRoute: "SEA TO FOREST",
  choiceTitle: "Did the summoning sea or the long winter stay with you?",
  choiceHelp: "Choose the iconic Gangneung frame or a slower forest-and-temple day; Seoul remains a separate city coda.",
  thesisTitle: "The place is simple; weather gives it myth.",
  experienceTitle: "Confirmed locations with distances the edit refuses to hide.",
  tripCutTitle: "One atmosphere, not three distant pins.",
  tripCutIntro: "Jumunjin, Woljeongsa and Seoul do not belong in one day. The choices keep the geography honest.",
  actionTitle: "Let conditions decide whether the frame is safe.",
  actionHelp: "Waves, snow and public circulation matter more than matching a screenshot.",
  nextTitle: "Keep one image; leave room for the real weather.",
  dek: "A poetic coast balanced with palace walls and winter memory.",
  lensThesis: ["Goblin made ordinary public landscapes feel supernatural by waiting for the right weather and emotional beat.", "A responsible route preserves that patience instead of compressing Gangwon and Seoul into a location race."],
  moments: [
    { title: "Flowers on an exposed breakwater", spoilerLabel: "Light context", context: "The Yeongjin/Jumunjin breakwater holds the drama’s famous summoning scene.", whyItStays: "Concrete, horizon and wind create an image almost anyone can recognize.", reality: "The site is prone to waves overtopping the structure; the sea has final say." },
    { title: "Love confirmed among firs", spoilerLabel: "Light context", context: "The Woljeongsa fir forest holds the snowy scene where the central couple confirm their feelings.", whyItStays: "A one-kilometre avenue slows the drama into a winter procession.", reality: "Snow is seasonal and never guaranteed; the trail remains worthwhile without it." },
  ],
  choices: [
    { id: "summoning-sea", number: "01", label: "Summoning Sea", eyebrow: "KEEP THE ICON", feeling: "The horizon where someone appears", promise: "Build a Gangneung half day around the breakwater, wind and a real seafood town.", cue: "JUMUNJIN · WIND · HORIZON", signals: ["romance", "coast", "iconic"], experienceIds: ["goblin-breakwater"], durationLabel: "3–4 hours", choiceNote: "The most recognizable route, dependent on sea conditions.", routeSummary: "Jumunjin Breakwater → harbor or fish market", isPrimary: true },
    { id: "winter-forest", number: "02", label: "Winter Forest", eyebrow: "KEEP THE SILENCE", feeling: "The path where time stretches", promise: "Walk the fir avenue and enter Woljeongsa with no demand that snow recreate the scene.", cue: "FIR TREES · TEMPLE · SLOW WALK", signals: ["forest", "heritage", "reflection"], experienceIds: ["goblin-woljeongsa"], durationLabel: "4–5 hours", choiceNote: "A Pyeongchang nature-and-temple route.", routeSummary: "Woljeongsa fir trail → Woljeongsa Temple", isPrimary: false },
  ],
  experiences: [
    { id: "goblin-breakwater", placeSlug: "jumunjin-breakwater", connectionType: "exact", evidenceIds: ["goblin-breakwater-source"], badge: "Confirmed filming location", contextLabel: "SUMMONING SCENE · GANGNEUNG", whyHere: "The unadorned concrete structure proves how little a memorable frame can need.", screenContext: "KTO identifies the Yeongjin Beach breakwater at 1609 Haean-ro as the place where the Goblin gives flowers to his bride.", travelerDecision: "Go only when the surface and waves look safe; use the harbor as the day’s real continuation.", visitDecisions: ["Official listing: open 24 hours and free.", "Do not step onto the breakwater during wave overtopping or warnings.", "From Jumunjin Bus Terminal, walk about 20 minutes or take a short taxi."], isOptional: false },
    { id: "goblin-woljeongsa", placeSlug: "woljeongsa-fir-forest", connectionType: "exact", evidenceIds: ["goblin-woljeongsa-source", "woljeongsa-trail"], badge: "Confirmed filming location", contextLabel: "LOVE SCENE · PYEONGCHANG", whyHere: "The long fir avenue makes duration, not spectacle, the emotional effect.", screenContext: "KTO confirms that the snowy forest scene where the couple affirm their love was filmed on this trail.", travelerDecision: "Walk the full avenue and visit the temple; treat snow as weather, not an operating promise.", visitDecisions: ["Official listing: trail open 24 hours, all year.", "Parking is available; public transport needs more planning.", "Winter footwear matters after snow or ice."], isOptional: false, imageSlug: "woljeongsa-fir-forest" },
  ],
  placeSeeds: [
    { slug: "jumunjin-breakwater", sourceIds: ["goblin-breakwater-source"], visitability: "dynamic", facts: [
      { kind: "hours", label: "Access", value: "Open 24 hours, all year", sourceId: "goblin-breakwater-source", volatility: "medium" },
      { kind: "admission", label: "Admission", value: "Free", sourceId: "goblin-breakwater-source", volatility: "low" },
    ] },
    { slug: "woljeongsa-fir-forest", sourceIds: ["goblin-woljeongsa-source", "woljeongsa-trail"], facts: [
      { kind: "hours", label: "Trail access", value: "Open 24 hours, all year", sourceId: "woljeongsa-trail", volatility: "medium" },
      { kind: "transit", label: "Address", value: "374-8 Odaesan-ro, Jinbu-myeon, Pyeongchang-gun", sourceId: "woljeongsa-trail", volatility: "low" },
    ] },
  ],
  evidence: [
    { id: "goblin-breakwater-source", publisher: "Korea Tourism Organization", title: "Jumunjin Breakwater", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=174269", sourceTier: "A", sourceType: "filming", supports: ["Guardian filming location", "address", "24-hour access", "year-round access", "parking"], accessedAt: CHECKED_AT, language: "en" },
    { id: "goblin-woljeongsa-source", publisher: "Korea Tourism Organization", title: "Guardian · Episode 9, Woljeongsa fir trail", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=219&vcontsId=1597928", sourceTier: "A", sourceType: "filming", supports: ["Snowy forest walk and address"], accessedAt: "2026-12-20", language: "en" },
    { id: "woljeongsa-trail", publisher: "Korea Tourism Organization", title: "Woljeongsa · Goblin scene and trail access", url: "https://spanish.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=174343", sourceTier: "A", sourceType: "place-operations", supports: ["Love scene, trail access, parking and address"], accessedAt: "2026-12-20", language: "es" },
  ],
  tripCuts: {
    "summoning-sea": [
      { timeLabel: "LATE AFTERNOON", title: "Jumunjin harbor", note: "Read the sea and wind before approaching the screen location." },
      { timeLabel: "SAFE LIGHT", title: "Yeongjin Beach breakwater", note: "Take the frame only if conditions allow and keep turns short." },
      { timeLabel: "DINNER", title: "Working port", note: "Finish with the real coastal economy that continues beyond the scene." },
    ],
    "winter-forest": [
      { timeLabel: "MORNING", title: "Odaesan arrival", note: "Dress for the actual temperature and trail surface." },
      { timeLabel: "SLOW WALK", title: "Woljeongsa fir avenue", note: "Let the full one-kilometre rhythm create the memory." },
      { timeLabel: "AFTERNOON", title: "Woljeongsa Temple", note: "End by understanding the living heritage at the trail’s destination." },
    ],
  },
  culturalActions: [
    { title: "A breakwater is infrastructure", context: "The iconic scene sits on a structure exposed to real surf.", action: "Leave immediately when water reaches the surface or warnings appear." },
    { title: "Snow is not inventory", context: "The winter image depends on conditions no guide can guarantee.", action: "Choose the forest for the walk, not a weather promise." },
    { title: "The temple completes the trail", context: "The fir avenue leads to a living Buddhist site.", action: "Carry the quiet into the temple grounds." },
  ],
  realityChecks: [
    { label: "Jumunjin/Yeongjin breakwater flower scene", status: "Confirmed by KTO", state: "confirmed" },
    { label: "Woljeongsa fir forest love scene", status: "Confirmed by KTO", state: "confirmed" },
    { label: "Guaranteed snow or safe sea", status: "Never guaranteed; live conditions decide", state: "not-confirmed" },
    { label: "Deoksugung city coda", status: "Held outside the two main routes to avoid false one-day geography", state: "editorial" },
  ],
  seo: { title: "Goblin Filming Locations — Jumunjin or Woljeongsa", description: "Choose the iconic Goblin breakwater or winter forest route with confirmed filming evidence and practical safety notes.", keywords: ["Goblin filming locations Korea", "Jumunjin breakwater Goblin", "Woljeongsa Goblin"] },
});

const itaewonClass = makeLens({
  slug: "itaewon-class",
  title: "Itaewon Class — The Climb Behind the Ambition",
  originalTitle: "이태원 클라쓰",
  placeLabel: "Itaewon + Namsan",
  editionLabel: "KOREA THROUGH THE SCREEN · SEOUL 05",
  proposition: "Choose the street energy or the climb that framed the ambition.",
  heroIntro: "Follow Itaewon’s shopfronts to Noksapyeong Overpass and the slopes of Namsan. The story feels earned because the city keeps making its characters climb.",
  heroMediaId: "itaewon-street",
  secondaryMediaId: "namsan-seoul-tower",
  mediaFocus: { hero: "50% 52%", secondary: "50% 44%" },
  fieldNoteTitle: "AMBITION HAS\nA STEEP STREET",
  fieldNoteTags: "WORK · FOOD · UPHILL SEOUL",
  collageNoteTitle: "Build the room.\nEarn the view.",
  collageNoteTags: "ITAEWON · NOKSAPYEONG · NAMSAN",
  mediaFlag: "ONE NEIGHBORHOOD ARC",
  stampLabel: "IC",
  stampRoute: "STREET TO HEIGHT",
  choiceTitle: "Did the independent street or the hard-won view stay with you?",
  choiceHelp: "Keep the day at street level, or climb from Noksapyeong toward Namsan and let the slope tell the story.",
  thesisTitle: "The city gives ambition a physical grade.",
  experienceTitle: "A neighborhood context and one confirmed elevated viewpoint.",
  tripCutTitle: "Move through Itaewon like a business day becoming a night.",
  tripCutIntro: "The route stays walkable, but the hills are real; stop when the climb stops being enjoyable.",
  actionTitle: "Support the street that supplied the drama’s energy.",
  actionHelp: "A meal or small purchase contributes more than photographing a business entrance.",
  nextTitle: "Keep the climb, then choose another Seoul register.",
  dek: "Independent food streets, steep climbs and a city built through ambition.",
  lensThesis: ["Itaewon’s role is bigger than one pub exterior: its international food streets make independence and reinvention plausible.", "Noksapyeong and Namsan turn social ascent into a route the body can feel."],
  moments: [
    { title: "A district where starting again looks possible", spoilerLabel: "Light context", context: "The drama places Sae-ro-yi’s business among Itaewon’s international streets and independent venues.", whyItStays: "Difference feels like an economic and personal opening.", reality: "Businesses change; the neighborhood is not a preserved production block." },
    { title: "The city seen after the climb", spoilerLabel: "Light context", context: "The official route uses Noksapyeong Overpass and Baekbeom Plaza on Namsan for elevated city scenes.", whyItStays: "Every skyline view is preceded by a slope.", reality: "N Seoul Tower is a useful orientation landmark, while Baekbeom Plaza is the confirmed official route stop." },
  ],
  choices: [
    { id: "build-the-room", number: "01", label: "Build the Room", eyebrow: "STAY STREET LEVEL", feeling: "The district where outsiders make a place", promise: "Walk Itaewon for independent food, changing businesses and the public energy behind DanBam.", cue: "FOOD · NIGHT STREET · INDEPENDENCE", signals: ["food", "city", "energy"], experienceIds: ["ic-itaewon"], durationLabel: "3–4 hours", choiceNote: "A late-afternoon-to-evening neighborhood route.", routeSummary: "Itaewon Station → independent meal → Noksapyeong edge", isPrimary: true },
    { id: "earn-the-view", number: "02", label: "Earn the View", eyebrow: "FOLLOW THE CLIMB", feeling: "The skyline after the hard part", promise: "Use Noksapyeong and Namsan’s slope to turn the drama’s ambition into a real walk.", cue: "OVERPASS · HILL · SKYLINE", signals: ["youth", "hope", "walking"], experienceIds: ["ic-namsan"], durationLabel: "3–5 hours", choiceNote: "A hill route; choose daylight and comfortable footwear.", routeSummary: "Noksapyeong → Haebangchon edge → Baekbeom Plaza", isPrimary: false },
  ],
  experiences: [
    { id: "ic-itaewon", placeSlug: "itaewon-street", connectionType: "cultural-context", evidenceIds: ["ic-kto"], badge: "Official route district", contextLabel: "DANBAM CONTEXT · WORKING STREETS", whyHere: "Itaewon’s changing food and nightlife economy is the social condition that makes the business story possible.", screenContext: "Korea Tourism Organization lists G Guesthouse as the setting for Sae-ro-yi and Yi-seo’s first meeting.", travelerDecision: "Choose one independent meal or venue and accept that storefronts evolve beyond the drama.", visitDecisions: ["Public streets are always accessible; business hours vary.", "Evening and weekends are crowded.", "Photograph active businesses only from public space and without blocking doors."], isOptional: false, imageSlug: "itaewon-street" },
    { id: "ic-namsan", placeSlug: "namsan-seoul-tower", connectionType: "editorial-pairing", evidenceIds: ["ic-kto", "ic-baekbeom", "ic-overpass", "nseoul-ops"], badge: "Route orientation", contextLabel: "BAEKBEOM PLAZA · NAMSAN ARC", whyHere: "The tower anchors the uphill geography, while the confirmed scene route centers on Baekbeom Plaza and the Noksapyeong Overpass.", screenContext: "The filmed stops are Noksapyeong Overpass and Baekbeom Plaza. Use the tower to orient yourself.", travelerDecision: "Finish at Baekbeom Plaza or continue to the tower only if time and legs allow.", visitDecisions: ["Baekbeom Plaza is the confirmed filming-route stop.", "The tower observatory is optional and ticketed.", "Use daylight for the uphill pedestrian route."], isOptional: false, imageSlug: "namsan-seoul-tower" },
  ],
  placeSeeds: [
    { slug: "itaewon-street", sourceIds: ["ic-kto"], facts: [
      { kind: "hours", label: "Street access", value: "Public streets open; individual venues set their own hours and holidays", sourceId: "ic-kto", volatility: "high" },
      { kind: "transit", label: "Starting point", value: "Itaewon Station or Noksapyeong Station on Subway Line 6", sourceId: "ic-kto", volatility: "medium" },
    ] },
    { slug: "namsan-seoul-tower", sourceIds: ["ic-kto", "ic-baekbeom", "ic-overpass", "nseoul-ops"], facts: [
      { kind: "hours", label: "Tower hours", value: "Weekdays 10:00–22:30; weekends 10:00–23:00; last entry 30 minutes before close", sourceId: "nseoul-ops", volatility: "high" },
      { kind: "admission", label: "Route choice", value: "Baekbeom Plaza and park route free; observatory ticketed", sourceId: "nseoul-ops", volatility: "high" },
    ] },
  ],
  evidence: [
    { id: "ic-kto", publisher: "Korea Tourism Organization", title: "Itaewon Class · G Guesthouse, Noksapyeong Overpass and Baekbeom Plaza", url: "https://english.visitkorea.or.kr/svc/sp/HallyuNew/contentsView.do?dataSetId=70&vcontsId=200508", sourceTier: "A", sourceType: "filming", supports: ["Itaewon locations and elevated scenes"], accessedAt: "2026-12-20", language: "en" },
    { id: "ic-baekbeom", publisher: "Seoul Metropolitan Government", title: "SOUL SPOT · Namsan Park Baekbeom Square", url: "https://soulspot.co.kr/en/namsan-park-baekbeom-square/", sourceTier: "A", sourceType: "filming", supports: ["Itaewon Class filming site"], accessedAt: "2026-12-20", language: "en" },
    { id: "ic-overpass", publisher: "Seoul Metropolitan Government", title: "SOUL SPOT · Noksapyeong Overpass", url: "https://soulspot.co.kr/en/noksapyeong-overpass/", sourceTier: "A", sourceType: "filming", supports: ["Itaewon Class filming site"], accessedAt: "2026-12-20", language: "en" },
    { id: "nseoul-ops", publisher: "Seoul Tourism Organization", title: "N Seoul Tower", url: "https://english.visitseoul.net/attractions/Namsan-Seoul-Tower/ENP000036", sourceTier: "A", sourceType: "place-operations", supports: ["hours", "admission model", "transit"], accessedAt: "2026-12-20", language: "en" },
  ],
  tripCuts: {
    "build-the-room": [
      { timeLabel: "LATE AFTERNOON", title: "Itaewon’s side streets", note: "Notice the mix of food businesses before choosing one place to support." },
      { timeLabel: "DINNER", title: "Independent table", note: "Let a real business—not a façade photo—hold the middle of the route." },
      { timeLabel: "EVENING", title: "Noksapyeong edge", note: "End where the neighborhood begins to rise toward Namsan." },
    ],
    "earn-the-view": [
      { timeLabel: "DAYLIGHT", title: "Noksapyeong Overpass", note: "Begin with the confirmed elevated route and safe pedestrian flow." },
      { timeLabel: "UPHILL", title: "Namsan approach", note: "Let the grade carry the drama’s ambition without rushing." },
      { timeLabel: "GOLDEN HOUR", title: "Baekbeom Plaza", note: "Finish at the official filming stop; the tower is optional." },
    ],
  },
  culturalActions: [
    { title: "A neighborhood is not one pub", context: "Itaewon’s role comes from its mix of people and independent businesses.", action: "Spend locally and read the district beyond one exterior." },
    { title: "Storefronts move on", context: "The drama’s businesses do not freeze a commercial street in time.", action: "Verify current venues and accept change as part of the visit." },
    { title: "Separate anchor from claim", context: "N Seoul Tower explains the geography, while Baekbeom Plaza is the confirmed route stop.", action: "Label the tower as orientation, not an exact scene." },
  ],
  realityChecks: [
    { label: "Noksapyeong Overpass and Baekbeom Plaza", status: "Confirmed by Seoul City and Korea Tourism Organization", state: "confirmed" },
    { label: "Itaewon business district", status: "Confirmed official route context; individual businesses change", state: "confirmed" },
    { label: "N Seoul Tower exact scene", status: "Not claimed; used only as route orientation", state: "editorial" },
    { label: "K-SPOT on-site visit", status: "Not yet conducted", state: "editorial" },
  ],
  seo: { title: "Itaewon Class Seoul Route — Itaewon, Noksapyeong and Namsan", description: "Choose street-level Itaewon or the official Noksapyeong-to-Namsan climb behind Itaewon Class.", keywords: ["Itaewon Class filming locations", "Noksapyeong Overpass Itaewon Class", "Baekbeom Plaza Itaewon Class"] },
});

const hometownChaChaCha = makeLens({
  slug: "hometown-cha-cha-cha",
  title: "Hometown Cha-Cha-Cha — The Town That Keeps Showing Up",
  originalTitle: "갯마을 차차차",
  placeLabel: "Pohang",
  editionLabel: "KOREA THROUGH THE SCREEN · POHANG 01",
  proposition: "Choose the Gongjin rhythm you want to join for a day.",
  heroIntro: "Gongjin is fictional, but its everyday engine is not. Cheongha’s market and the hill above the coast turn errands, neighbors and a weathered boat into a believable community.",
  heroMediaId: "cheongha-market",
  mediaFocus: { hero: "50% 48%" },
  fieldNoteTitle: "A TOWN IS\nREPEATED CARE",
  fieldNoteTags: "MARKET · NEIGHBORS · EAST SEA",
  collageNoteTitle: "Run an errand.\nClimb for the view.",
  collageNoteTags: "CHEONGHA · SABANG",
  mediaFlag: "MARKET OR HILL",
  stampLabel: "PHG",
  stampRoute: "TOWN TO SEA",
  choiceTitle: "Did Gongjin feel like a market or a lookout?",
  choiceHelp: "Join Cheongha on a real market day, or climb to the boat and let the coast widen the story.",
  thesisTitle: "Community is the distance between one errand and the next.",
  experienceTitle: "Two exact Pohang anchors behind the fictional town.",
  tripCutTitle: "Spend the day where Gongjin still has daily life.",
  tripCutIntro: "The route works best when the market calendar or the coastal weather makes the first decision.",
  actionTitle: "Be a customer before being a fan.",
  actionHelp: "The market is still a workplace, and some recognizable buildings remain active or private.",
  nextTitle: "Leave Gongjin as a town, not a collection of set pieces.",
  dek: "A harbor-town rhythm where errands, neighbors and romance overlap.",
  lensThesis: ["The drama’s comfort comes from mutual obligation: the town is the spatial form of that repetition.", "Cheongha Market and Sabang Memorial Park reveal the town at two scales—close exchange and a wide coastal horizon."],
  moments: [
    { title: "The market that makes everyone visible", spoilerLabel: "Light context", context: "Cheongha Market stands in for Gongjin Market, with several familiar storefronts around its working stalls.", whyItStays: "There is no anonymity in the route between coffee, hardware and groceries.", reality: "The fifth-day market is fullest only on dates ending in 1 and 6; some set façades cannot be entered." },
    { title: "A boat above the sea", spoilerLabel: "Light context", context: "Sabang Memorial Park holds Chief Hong’s boat-on-the-hill hideout.", whyItStays: "The unlikely image gives private reflection a public horizon.", reality: "It is a park route with a climb; conditions and set preservation can change." },
  ],
  choices: [
    { id: "market-neighbors", number: "01", label: "Market Neighbors", eyebrow: "JOIN THE ROUTINE", feeling: "Gongjin where every errand becomes a conversation", promise: "Visit Cheongha on its real five-day cycle, shop a little and let the stalls—not the props—lead.", cue: "DATES 1 & 6 · MORNING · LOCAL WORK", signals: ["community", "market", "food"], experienceIds: ["hccc-market"], durationLabel: "3–4 hours", choiceNote: "Best on one of the six monthly market dates ending in 1 or 6.", routeSummary: "Cheongha Market → public set markers → local lunch", isPrimary: true },
    { id: "boat-horizon", number: "02", label: "Boat Horizon", eyebrow: "CLIMB ABOVE TOWN", feeling: "The quiet place Chief Hong keeps", promise: "Walk Sabang Memorial Park to the boat and give the East Sea enough time to become more than a background.", cue: "HILL · BOAT · COAST", signals: ["coast", "reflection", "walking"], experienceIds: ["hccc-sabang"], durationLabel: "3–4 hours", choiceNote: "A weather-led coastal park route.", routeSummary: "Sabang Memorial Park → Mugeunbong → coast view", isPrimary: false },
  ],
  experiences: [
    { id: "hccc-market", placeSlug: "cheongha-market", connectionType: "exact", evidenceIds: ["hccc-market-source", "hccc-route-source"], badge: "Confirmed Gongjin Market", contextLabel: "WORKING MARKET · SET MARKERS", whyHere: "The market gathers the fictional town’s repeated errands inside a real local trading place.", screenContext: "KTO confirms Cheongha Market as Gongjin Market and lists preserved exterior markers for several drama businesses.", travelerDecision: "Time the visit to a date ending in 1 or 6 and spend with real stalls; treat set façades as exterior-only unless current signs say otherwise.", visitDecisions: ["Market dates: 1, 6, 11, 16, 21 and 26.", "Listed market hours run from sunrise to sunset; individual stores vary.", "The Oyun Café exterior is associated with an active factory; do not interrupt work."], isOptional: false, imageSlug: "cheongha-market" },
    { id: "hccc-sabang", placeSlug: "sabang-memorial-park", connectionType: "exact", evidenceIds: ["hccc-route-source"], badge: "Confirmed filming location", contextLabel: "CHIEF HONG’S BOAT · COAST VIEW", whyHere: "The park turns the fictional town into an actual coastline and gives the character’s refuge physical height.", screenContext: "KTO identifies Sabang Memorial Park and the boat on Mugeunbong as Chief Hong’s hideout.", travelerDecision: "Use it as a park walk and coast view; check the current condition of the retained set before promising a photo.", visitDecisions: ["The summit approach involves an uphill walk.", "Set condition can change independently of park access.", "Car or taxi makes the coastal route more practical."], isOptional: false },
  ],
  placeSeeds: [
    { slug: "cheongha-market", sourceIds: ["hccc-market-source", "hccc-route-source"], facts: [
      { kind: "hours", label: "Market dates", value: "1, 6, 11, 16, 21 and 26 of each month", sourceId: "hccc-market-source", volatility: "medium" },
      { kind: "hours", label: "Listed hours", value: "Sunrise–sunset; individual stores vary", sourceId: "hccc-market-source", volatility: "high" },
      { kind: "admission", label: "Admission", value: "Free public market", sourceId: "hccc-market-source", volatility: "low" },
    ] },
    { slug: "sabang-memorial-park", sourceIds: ["hccc-route-source"], facts: [
      { kind: "hours", label: "Visit planning", value: "Outdoor park; use daylight and verify current access or maintenance notices", sourceId: "hccc-route-source", volatility: "high" },
      { kind: "transit", label: "Address", value: "1801 Haean-ro, Buk-gu, Pohang-si, Gyeongsangbuk-do", sourceId: "hccc-route-source", volatility: "low" },
    ], override: { name: "Sabang Memorial Park", koreanName: "사방기념공원", region: "gyeongsang" as Region, area: "Buk-gu, Pohang", officialAddress: "1801 Haean-ro, Buk-gu, Pohang-si, Gyeongsangbuk-do", lat: 36.1650177, lng: 129.3981853, coordinateType: "approximate" } },
  ],
  evidence: [
    { id: "hccc-market-source", publisher: "Korea Tourism Organization", title: "Cheongha Gongjin Market", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=206318", sourceTier: "A", sourceType: "place-operations", supports: ["Gongjin Market filming", "market dates", "hours", "address"], accessedAt: CHECKED_AT, language: "en" },
    { id: "hccc-route-source", publisher: "Korea Tourism Organization", title: "The Love Story in Gongjin is Still Ongoing!", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=224805", sourceTier: "A", sourceType: "filming", supports: ["Cheongha Market", "Oyun Cafe access warning", "Sabang Memorial Park boat", "addresses and transit"], accessedAt: CHECKED_AT, language: "en" },
  ],
  tripCuts: {
    "market-neighbors": [
      { timeLabel: "MORNING", title: "Cheongha Gongjin Market", note: "Arrive on a date ending in 1 or 6 while the real market is active." },
      { timeLabel: "MIDDAY", title: "Public drama markers", note: "Read exterior signs without entering active or closed workspaces." },
      { timeLabel: "LUNCH", title: "One local table", note: "Complete the community route by becoming a customer." },
    ],
    "boat-horizon": [
      { timeLabel: "LATE MORNING", title: "Sabang Memorial Park", note: "Begin at the park and check any current access notice." },
      { timeLabel: "UPHILL", title: "Mugeunbong boat", note: "Let the climb make the private refuge feel earned." },
      { timeLabel: "AFTERNOON", title: "East Sea outlook", note: "Stay for the coast instead of adding an unrelated photo stop." },
    ],
  },
  culturalActions: [
    { title: "Market day is the real set", context: "The monthly cycle matters more than a preserved sign.", action: "Choose dates ending in 1 or 6 and buy from working vendors." },
    { title: "A façade can still be a workplace", context: "The familiar Oyun Café exterior is tied to an active factory.", action: "Stay outside and never interrupt operations." },
    { title: "The boat may change", context: "Retained outdoor set pieces age and can be maintained or removed.", action: "Verify condition before making it the trip’s only promise." },
  ],
  realityChecks: [
    { label: "Cheongha as Gongjin Market", status: "Confirmed by KTO", state: "confirmed" },
    { label: "Sabang Memorial Park boat", status: "Confirmed by KTO; current set condition remains dynamic", state: "confirmed" },
    { label: "Igari Anchor Observatory", status: "Removed: official listing connects it to Run On, not this title", state: "not-confirmed" },
    { label: "K-SPOT on-site visit", status: "Not yet conducted", state: "editorial" },
  ],
  seo: { title: "Hometown Cha-Cha-Cha Pohang Locations — Market or Boat Route", description: "Choose Cheongha Gongjin Market or Sabang Memorial Park with verified filming evidence, market dates and visitor cautions.", keywords: ["Hometown Cha-Cha-Cha filming locations", "Cheongha Gongjin Market", "Sabang Memorial Park"] },
});

const twentyFiveTwentyOne = makeLens({
  slug: "twenty-five-twenty-one",
  title: "Twenty-Five Twenty-One — Jeonju at the Speed of Memory",
  originalTitle: "스물다섯 스물하나",
  placeLabel: "Jeonju",
  editionLabel: "KOREA THROUGH THE SCREEN · JEONJU 01",
  proposition: "Choose the Jeonju memory you want to walk into.",
  heroIntro: "A short tunnel carries the drama’s emotional weight, while the surrounding hanok district lets youth, food and older city textures coexist without becoming a frozen set.",
  heroMediaId: "jeonju-hanok-village",
  mediaFocus: { hero: "50% 52%" },
  fieldNoteTitle: "MEMORY MOVES\nTHROUGH THE CITY",
  fieldNoteTags: "YOUTH · TUNNEL · HANOK",
  collageNoteTitle: "Hold the scene.\nWalk beyond it.",
  collageNoteTags: "HANBYEOK · GYO-DONG",
  mediaFlag: "4.2 KM · JEONJU CUT",
  stampLabel: "JJU",
  stampRoute: "TUNNEL TO TOWN",
  choiceTitle: "Did you keep the tunnel or the whole season of youth?",
  choiceHelp: "Stay with the confirmed emotional location, or let the wider Jeonju route turn one scene into a full day.",
  thesisTitle: "A remembered year needs more than one preserved frame.",
  experienceTitle: "One exact scene and one honest city continuation.",
  tripCutTitle: "Make the tunnel the hinge, not the whole trip.",
  tripCutIntro: "The official filming itinerary is about 4.2 km, compact enough to move on foot without manufacturing urgency.",
  actionTitle: "Keep private memories private, even when the exterior is famous.",
  actionHelp: "The best public route uses the tunnel, stream and village; booked lodging and homes need different boundaries.",
  nextTitle: "Carry the motion of the city, not only the still frame.",
  dek: "Youth, movement and the streets that make memory feel close again.",
  lensThesis: ["The series appears nostalgic because Jeonju lets several periods remain visible in one walk.", "Hanbyeok Tunnel is the verified emotional anchor; the hanok village supplies present-day food, craft and public life around it."],
  moments: [
    { title: "Encouragement and goodbye in one tunnel", spoilerLabel: "Light context", context: "Hanbyeok Tunnel appears in scenes where the leads encourage each other and later separate.", whyItStays: "The same 60-metre passage holds opposite emotions without changing shape.", reality: "It is a public local path with no parking at the tunnel itself." },
    { title: "Youth moving through old Jeonju", spoilerLabel: "Light context", context: "The official 4.2 km itinerary links the tunnel to several Jeonju filming traces near the hanok district.", whyItStays: "Old roofs and ordinary streets make remembered time feel continuous.", reality: "Some famous houses or former businesses are private, closed or bookable only under current terms." },
  ],
  choices: [
    { id: "one-tunnel", number: "01", label: "One Tunnel", eyebrow: "HOLD THE EMOTIONAL ANCHOR", feeling: "The place where encouragement becomes goodbye", promise: "Approach Hanbyeok Tunnel slowly along the stream and let one confirmed place carry both memories.", cue: "HANBYEOK · STREAM · GOLDEN HOUR", signals: ["nostalgia", "romance", "reflection"], experienceIds: ["2521-tunnel"], durationLabel: "2–3 hours", choiceNote: "A compact walking route from the hanok village edge.", routeSummary: "Jeonjucheon → Hanbyeokdang → Hanbyeok Tunnel", isPrimary: true },
    { id: "whole-youth", number: "02", label: "Whole Youth", eyebrow: "LET THE CITY CONTINUE", feeling: "A season that spills beyond one scene", promise: "Use the tunnel as a hinge, then return through hanok lanes, food, craft and the present-day city.", cue: "4.2 KM · HANOK · ALL-DAY WALK", signals: ["youth", "city", "heritage"], experienceIds: ["2521-hanok", "2521-tunnel"], durationLabel: "5–6 hours", choiceNote: "An on-foot day with food and craft breaks.", routeSummary: "Jeonju Hanok Village → Hanbyeok Tunnel → evening lanes", isPrimary: false },
  ],
  experiences: [
    { id: "2521-tunnel", placeSlug: "hanbyeok-tunnel", connectionType: "exact", evidenceIds: ["2521-tunnel-source", "2521-route-source"], badge: "Confirmed filming location", contextLabel: "ENCOURAGEMENT · BREAKUP", whyHere: "The 60-metre passage is small enough to feel personal and open enough to remain part of daily Jeonju.", screenContext: "KTO confirms the tunnel for multiple romantic and emotional scenes, including encouragement and separation.", travelerDecision: "Walk in from the hanok village edge; keep recreations brief and leave the local path clear.", visitDecisions: ["Official listing: open 24 hours, all year and free.", "No parking is available at the tunnel.", "Use daylight or golden hour and watch for cyclists and pedestrians."], isOptional: false },
    { id: "2521-hanok", placeSlug: "jeonju-hanok-village", connectionType: "cultural-context", evidenceIds: ["2521-route-source"], badge: "Official itinerary context", contextLabel: "WIDER JEONJU · FOOD & CRAFT", whyHere: "The district turns one filming landmark into a day with living culture, meals and several layers of time.", screenContext: "KTO’s Twenty-Five Twenty-One route is centered in Jeonju and places Hanbyeok Tunnel near the hanok village within a 4.2 km course.", travelerDecision: "Use public lanes, museums and food stops; do not assume a recognizable residence is open to visitors.", visitDecisions: ["Public streets are open; individual attractions and shops keep their own hours.", "Day-trip crowds peak around midday.", "If visiting a drama-linked guesthouse, book through its current official channel."], isOptional: false, imageSlug: "jeonju-hanok-village" },
  ],
  placeSeeds: [
    { slug: "hanbyeok-tunnel", sourceIds: ["2521-tunnel-source", "2521-route-source"], facts: [
      { kind: "hours", label: "Access", value: "Open 24 hours, all year", sourceId: "2521-tunnel-source", volatility: "medium" },
      { kind: "admission", label: "Admission", value: "Free", sourceId: "2521-tunnel-source", volatility: "low" },
      { kind: "transit", label: "Parking", value: "No parking at the tunnel; walk from the Hanbyeokdang or hanok village area", sourceId: "2521-tunnel-source", volatility: "medium" },
    ] },
    { slug: "jeonju-hanok-village", sourceIds: ["2521-route-source"], facts: [
      { kind: "hours", label: "Area access", value: "Public village streets open; individual museums, shops and lodging set their own hours", sourceId: "2521-route-source", volatility: "high" },
      { kind: "transit", label: "Route scale", value: "Official Twenty-Five Twenty-One itinerary totals approximately 4.2 km", sourceId: "2521-route-source", volatility: "low" },
    ] },
  ],
  evidence: [
    { id: "2521-tunnel-source", publisher: "Korea Tourism Organization", title: "Hanbyeok Tunnel", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=175321", sourceTier: "A", sourceType: "place-operations", supports: ["filming scenes", "24-hour access", "free admission", "no parking"], accessedAt: CHECKED_AT, language: "en" },
    { id: "2521-route-source", publisher: "Korea Tourism Organization", title: "A Look Back at the Innocent Youth: Twenty-Five Twenty-One Filming Spots", url: "https://english.visitkorea.or.kr/svc/whereToGo/hdrdslt/hdrdsltView.do?crsSn=383287&menuSn=217", sourceTier: "A", sourceType: "filming", supports: ["Jeonju route", "Hanbyeok Tunnel", "4.2 km itinerary", "private/closed location distinctions"], accessedAt: CHECKED_AT, language: "en" },
  ],
  tripCuts: {
    "one-tunnel": [
      { timeLabel: "LATE AFTERNOON", title: "Jeonjucheon approach", note: "Walk from the village edge and let the stream slow the arrival." },
      { timeLabel: "GOLDEN HOUR", title: "Hanbyeok Tunnel", note: "Hold both screen memories without occupying the path." },
      { timeLabel: "AFTERWARD", title: "Hanbyeokdang outlook", note: "End above the stream rather than chasing a private-house pin." },
    ],
    "whole-youth": [
      { timeLabel: "LATE MORNING", title: "Jeonju Hanok Village", note: "Begin with public craft, food and street life." },
      { timeLabel: "AFTERNOON", title: "Hanbyeok Tunnel", note: "Use the exact location as the emotional hinge of the walk." },
      { timeLabel: "EVENING", title: "Return through Gyo-dong", note: "Let present-day Jeonju close the remembered season." },
    ],
  },
  culturalActions: [
    { title: "One place can hold two scenes", context: "The tunnel’s meaning changes across the story while the structure stays the same.", action: "Read the sequence instead of collecting duplicate photos." },
    { title: "Public route, shared path", context: "Hanbyeok Tunnel remains part of local pedestrian movement.", action: "Keep tripods and groups out of the centre line." },
    { title: "The city is still present tense", context: "Jeonju’s hanok district is a working visitor economy, not a youth-drama museum.", action: "Choose current food, craft and public institutions." },
  ],
  realityChecks: [
    { label: "Hanbyeok Tunnel emotional scenes", status: "Confirmed by KTO", state: "confirmed" },
    { label: "Jeonju 4.2 km official filming itinerary", status: "Confirmed by KTO", state: "confirmed" },
    { label: "Private or closed houses", status: "Excluded from the free public route unless current access is explicit", state: "not-confirmed" },
    { label: "K-SPOT on-site visit", status: "Not yet conducted", state: "editorial" },
  ],
  seo: { title: "Twenty-Five Twenty-One Jeonju Locations — Hanbyeok Tunnel Route", description: "Choose a focused Hanbyeok Tunnel walk or a full Jeonju day using official filming evidence and public-access boundaries.", keywords: ["Twenty-Five Twenty-One filming locations", "Hanbyeok Tunnel", "Jeonju Twenty-Five Twenty-One"] },
});

export const EXPANDED_KOREA_LENSES: KoreaLensRecord[] = [
  kpopDemonHunters,
  queenOfTears,
  lovelyRunner,
  welcomeToSamdalri,
  ourBlues,
  goblin,
  itaewonClass,
  hometownChaChaCha,
  twentyFiveTwentyOne,
];
