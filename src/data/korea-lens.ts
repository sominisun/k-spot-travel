import { SCREEN_VISITS } from "./screen-visits";
import { makeScreenLens } from "./korea-lens-screen-visits";
import { MOVING_PACHINKO_LENSES } from "@/data/korea-lens-moving-pachinko";
import { VALUE_KOREA_LENSES } from "@/data/korea-lens-value-expansion";
import { BASIC_UPGRADE_LENSES } from "@/data/korea-lens-basic-upgrades";
import { EXPANDED_KOREA_LENSES } from "@/data/korea-lens-expanded";
import type { Region } from "@/lib/types";

export type LensConnectionType =
  | "exact"
  | "cultural-context"
  | "editorial-pairing";

export type VerificationState = "confirmed" | "not-confirmed" | "editorial";

export interface EvidenceRecord {
  id: string;
  publisher: string;
  title: string;
  url: string;
  sourceTier: "A" | "B" | "C";
  sourceType: "official-title" | "filming" | "place-operations" | "culture";
  supports: string[];
  accessedAt: string;
  language: string;
}

export interface OperationalFact {
  kind: "hours" | "closure" | "admission" | "transit";
  label: string;
  value: string;
  sourceId: string;
  checkedAt: string;
  volatility: "low" | "medium" | "high";
}

export interface PlaceRecord {
  slug: string;
  name: string;
  koreanName: string;
  navigationQuery?: string;
  region: Region;
  area: string;
  officialAddress: string;
  lat?: number;
  lng?: number;
  coordinateType: "entrance" | "center" | "approximate";
  visitability: "public" | "limited" | "dynamic" | "not-visitable";
  officialSourceIds: string[];
  operationalFacts: OperationalFact[];
}

export interface LensExperience {
  id: string;
  placeSlug: string;
  connectionType: LensConnectionType;
  evidenceIds: string[];
  badge: string;
  contextLabel: string;
  whyHere: string;
  screenContext: string;
  travelerDecision: string;
  visitDecisions: string[];
  isOptional: boolean;
  imageSlug?: string;
}

export interface LensChoice {
  id: string;
  number: string;
  label: string;
  eyebrow: string;
  feeling: string;
  promise: string;
  cue: string;
  signals: string[];
  experienceIds: string[];
  durationLabel: string;
  choiceNote: string;
  routeSummary: string;
  isPrimary: boolean;
}

export interface TripCutStop {
  timeLabel: string;
  title: string;
  note: string;
  optional?: boolean;
}

export interface KoreaLensRecord {
  visitScope?: "stop";
  slug: string;
  workSlug: string;
  status: "draft" | "review" | "published" | "stale";
  title: string;
  originalTitle: string;
  dek: string;
  lensThesis: string[];
  moments: {
    title: string;
    spoilerLabel: string;
    context: string;
    whyItStays: string;
    reality: string;
  }[];
  spoilerLevel: "light";
  durationLabel: string;
  heroMediaId: string;
  secondaryMediaId?: string;
  presentation: {
    mediaFocus: {
      hero: string;
      secondary: string;
      experiences: Record<string, string>;
    };
    editionLabel: string;
    placeLabel: string;
    proposition: string;
    heroIntro: string;
    heroAlt: string;
    secondaryAlt?: string;
    fieldNote: string;
    fieldNoteTitle: string;
    fieldNoteTags: string;
    collageNote: string;
    collageNoteTitle: string;
    collageNoteTags: string;
    mediaFlag: string;
    stampLabel: string;
    stampRoute: string;
    choiceEyebrow: string;
    choiceTitle: string;
    choiceHelp: string;
    thesisTitle: string;
    thesisCta: string;
    experienceTitle: string;
    experienceHelp: string;
    tripCutTitle: string;
    tripCutIntro: string;
    actionTitle: string;
    actionHelp: string;
    realityTitle: string;
    realityIntro: string;
    nextTitle: string;
    nextLinks: { eyebrow: string; label: string; href: string; destination: string }[];
  };
  lastEditorialReview: string;
  fieldChecked: boolean;
  choices: LensChoice[];
  experiences: LensExperience[];
  places: PlaceRecord[];
  evidence: EvidenceRecord[];
  tripCuts: Record<string, TripCutStop[]>;
  culturalActions: { title: string; context: string; action: string }[];
  realityChecks: {
    label: string;
    status: string;
    state: VerificationState;
  }[];
  sources: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

const CHECKED_AT = "2026-09-11";

export const wlgYTJejuLens: KoreaLensRecord = {
  slug: "when-life-gives-you-tangerines",
  workSlug: "when-life-gives-you-tangerines",
  status: "review",
  title: "When Life Gives You Tangerines — The Jeju It Showed Us",
  originalTitle: "폭싹 속았수다",
  dek: "Understand the island behind the story, then choose one part of it to experience well.",
  lensThesis: [
    "Jeju is not scenery placed behind Ae-sun and Gwan-sik. Distance, weather and work shape what their family can dream of — and what it costs to keep going.",
    "Start with the people and the labor, then look at the landscape. The coast will mean more than a familiar frame.",
  ],
  moments: [
    {
      title: "The sea as work",
      spoilerLabel: "Light context",
      context: "The coast repeatedly appears as a place where women work, households survive and knowledge passes between generations.",
      whyItStays: "The landscape carries responsibility before it becomes a view.",
      reality: "Use the Haenyeo Museum to understand the living culture; do not expect a staged dive on demand.",
    },
    {
      title: "Distance shaping family life",
      spoilerLabel: "Light context",
      context: "Weather, roads and the distance between island communities change what the family can choose and how quickly help can arrive.",
      whyItStays: "Jeju feels emotionally larger than its map.",
      reality: "Build one coast into the day instead of treating East and West as a single checklist.",
    },
  ],
  spoilerLevel: "light",
  durationLabel: "5–7 hours",
  heroMediaId: "seongsan-ilchulbong",
  secondaryMediaId: "seopjikoji",
  presentation: {
    mediaFocus: {
      hero: "50% 58%",
      secondary: "50% 52%",
      experiences: {
        "haenyeo-museum": "50% 44%",
        seongsan: "50% 58%",
        seopjikoji: "50% 50%",
        handam: "50% 54%",
      },
    },
    editionLabel: "KOREA THROUGH THE SCREEN · JEJU 01",
    placeLabel: "Jeju",
    proposition: "Choose the Jeju you want to carry home.",
    heroIntro: "The series made Jeju feel bigger than a beautiful backdrop. Turn what stayed with you into one coast you can actually experience.",
    heroAlt: "Seongsan Ilchulbong at blue hour on Jeju Island",
    secondaryAlt: "The coastal path at Seopjikoji on Jeju Island",
    fieldNote: "THE JEJU FIELD NOTE",
    fieldNoteTitle: "THE SEA\nRAISED THEM",
    fieldNoteTags: "WORK · WEATHER · FAMILY · COAST",
    collageNote: "KOREA LENS / JEJU 01",
    collageNoteTitle: "From a screen feeling\nto a real coast.",
    collageNoteTags: "WORK · WEATHER · COAST",
    mediaFlag: "02 · REAL JEJU",
    stampLabel: "JEJU",
    stampRoute: "SCREEN TO COAST",
    choiceEyebrow: "START WITH A FEELING, NOT A PIN",
    choiceTitle: "Which Jeju stayed with you?",
    choiceHelp: "Your answer changes the places, pace and route below.",
    thesisTitle: "See the work before the view.",
    thesisCta: "Take this Lens into Jeju",
    experienceTitle: "Honest connections for the coast you chose.",
    experienceHelp: "Every label tells you why a place is here before you decide to go.",
    tripCutTitle: "A day with a point of view.",
    tripCutIntro: "Enough direction to move, enough room to travel.",
    actionTitle: "Let the story change your behavior.",
    actionHelp: "Three small decisions make this more than a filming-location hunt.",
    realityTitle: "Know what is fact, context or our edit.",
    realityIntro: "Trust means showing exactly what we know, including what has not been field checked.",
    nextTitle: "One screen story can become a real journey.",
    nextLinks: [
      { eyebrow: "Go deeper in Jeju", label: "Explore the longer route", href: "/routes/jeju-tangerines-trail", destination: "longer_route" },
      { eyebrow: "Connect more titles", label: "Find My Korea Lens", href: "/planner", destination: "my_lens" },
    ],
  },
  lastEditorialReview: CHECKED_AT,
  fieldChecked: false,
  choices: [
    {
      id: "east-jeju",
      number: "01",
      label: "East Jeju",
      eyebrow: "The deeper Lens",
      feeling: "The sea that raised them",
      promise: "Follow the work, resilience and volcanic coast behind the story.",
      cue: "HAENYEO · WORK · WIDE-OPEN SEA",
      signals: ["haenyeo", "sea labor", "volcanic coast"],
      experienceIds: ["haenyeo-museum", "seongsan", "seopjikoji"],
      durationLabel: "5–7 hours",
      choiceNote: "Choose this if the haenyeo, island work and exposed coast stayed with you.",
      routeSummary: "Museum → local lunch → Seongsan → optional cape",
      isPrimary: true,
    },
    {
      id: "west-jeju",
      number: "02",
      label: "West Jeju",
      eyebrow: "The lighter option",
      feeling: "The coast that lets you breathe",
      promise: "Keep the feeling, lose the checklist, and take one unhurried walk.",
      cue: "SLOW WALK · SMALL RADIUS · SUNSET",
      signals: ["quiet coast", "slow walk", "sunset"],
      experienceIds: ["handam"],
      durationLabel: "2–3 hours",
      choiceNote: "Choose this if you want a simple coast walk without crossing the island.",
      routeSummary: "Handam → coast walk → return to start",
      isPrimary: false,
    },
  ],
  experiences: [
    {
      id: "haenyeo-museum",
      placeSlug: "jeju-haenyeo-museum",
      connectionType: "cultural-context",
      evidenceIds: ["kto-haenyeo-museum", "unesco-haenyeo"],
      badge: "Cultural context",
      contextLabel: "Start here · Indoor",
      whyHere:
        "Ae-sun’s mother belongs to Jeju’s haenyeo community. The museum turns the series’ sea scenes from picturesque images into labor, knowledge and inheritance.",
      screenContext:
        "On screen, women enter the sea as part of family survival and village life. Here, tools and donated objects reveal the system behind that work.",
      travelerDecision:
        "Visit before the coast if you want the landscape to carry the story’s meaning. Skip only if your day cannot hold an hour indoors.",
      visitDecisions: [
        "Allow about one hour for the permanent displays.",
        "Look for the reconstructed haenyeo house and food-culture sections.",
        "Treat live demonstrations as weather- and operation-dependent.",
      ],
      isOptional: false,
    },
    {
      id: "seongsan",
      placeSlug: "seongsan-ilchulbong",
      connectionType: "exact",
      evidenceIds: ["kto-wlgyt-filming", "visit-jeju-seongsan"],
      badge: "Exact place",
      contextLabel: "Officially confirmed · Outdoor",
      whyHere:
        "The Korea Tourism Organization identifies Seongsan Ilchulbong as a filming location for the series. It is the Pilot’s only screen connection that meets K-SPOT’s official-source threshold.",
      screenContext:
        "The official source does not identify an exact episode, scene or camera position. This Lens does not turn a fan association into a fact.",
      travelerDecision:
        "Choose the free lower coast for scale and sea; choose the paid summit for the crater and wider view. Strong wind and stairs should decide for you.",
      visitDecisions: [
        "Free base: the landscape without a sustained climb.",
        "Paid summit: stairs, weather exposure and a wider view.",
        "Check current hours and last ticketing before departure.",
      ],
      isOptional: false,
      imageSlug: "seongsan-ilchulbong",
    },
    {
      id: "seopjikoji",
      placeSlug: "seopjikoji",
      connectionType: "editorial-pairing",
      evidenceIds: ["visit-jeju-seopjikoji"],
      badge: "Editor’s pairing",
      contextLabel: "Optional finish · Outdoor",
      whyHere:
        "This cape gives an East Jeju day a coherent coastal ending, with Seongsan in the wider landscape, without sending you across the island.",
      screenContext:
        "K-SPOT has not found an official source confirming it as a filming location for this title. Visit it as part of the island the story helps you notice.",
      travelerDecision:
        "Go if the sky is clear and you still want open coast. Skip if wind, fading light or a full day make the extra stop feel forced.",
      visitDecisions: [
        "Make the decision after Seongsan, not before the trip.",
        "Check the live bus route if you are not driving.",
        "Parking charges may apply even without general admission.",
      ],
      isOptional: true,
      imageSlug: "seopjikoji",
    },
    {
      id: "handam",
      placeSlug: "handam-coastal-trail",
      connectionType: "editorial-pairing",
      evidenceIds: ["kto-handam"],
      badge: "Editor’s pairing",
      contextLabel: "West alternative · Outdoor",
      whyHere:
        "Handam is a compact western-coast alternative for travelers who want Jeju’s shore more than a filming-location checklist.",
      screenContext:
        "K-SPOT has not found an official source confirming Handam as a filming location for this series. The connection is thematic and openly labeled.",
      travelerDecision:
        "Choose this for a short, unhurried coast walk. Do not add the east route on the same day just to complete a list.",
      visitDecisions: [
        "The signed coastal section is about 1.2 km.",
        "Walk from Aewol toward Gwakji for a simple one-direction plan.",
        "Allow extra time for crowded cafés and parking at peak periods.",
      ],
      isOptional: false,
    },
  ],
  places: [
    {
      slug: "jeju-haenyeo-museum",
      name: "Jeju Haenyeo Museum",
      koreanName: "제주해녀박물관",
      region: "jeju",
      area: "Gujwa-eup, Jeju City",
      officialAddress: "26 Haenyeobangmulgwan-gil, Gujwa-eup, Jeju-si",
      lat: 33.52361,
      lng: 126.86343,
      coordinateType: "entrance",
      visitability: "public",
      officialSourceIds: ["kto-haenyeo-museum"],
      operationalFacts: [
        { kind: "hours", label: "Hours", value: "09:00–18:00 · last admission 17:00", sourceId: "kto-haenyeo-museum", checkedAt: CHECKED_AT, volatility: "medium" },
        { kind: "closure", label: "Closed", value: "Mondays and listed holiday dates", sourceId: "kto-haenyeo-museum", checkedAt: CHECKED_AT, volatility: "medium" },
        { kind: "admission", label: "Admission", value: "Adult KRW 1,100 at last remote check", sourceId: "kto-haenyeo-museum", checkedAt: CHECKED_AT, volatility: "medium" },
      ],
    },
    {
      slug: "seongsan-ilchulbong",
      name: "Seongsan Ilchulbong",
      koreanName: "성산일출봉",
      region: "jeju",
      area: "Seongsan-eup, Seogwipo",
      officialAddress: "284-12 Ilchul-ro, Seongsan-eup, Seogwipo-si",
      lat: 33.45889,
      lng: 126.94082,
      coordinateType: "entrance",
      visitability: "public",
      officialSourceIds: ["visit-jeju-seongsan"],
      operationalFacts: [
        { kind: "hours", label: "Hours", value: "Seasonal opening; last ticketing one hour before close", sourceId: "visit-jeju-seongsan", checkedAt: CHECKED_AT, volatility: "high" },
        { kind: "closure", label: "Closed", value: "First Monday of each month; holiday exceptions apply", sourceId: "visit-jeju-seongsan", checkedAt: CHECKED_AT, volatility: "medium" },
        { kind: "admission", label: "Summit", value: "Adult KRW 5,000 at last remote check", sourceId: "visit-jeju-seongsan", checkedAt: CHECKED_AT, volatility: "medium" },
      ],
    },
    {
      slug: "seopjikoji",
      name: "Seopjikoji",
      koreanName: "섭지코지",
      region: "jeju",
      area: "Seongsan-eup, Seogwipo",
      officialAddress: "262 Seopjikoji-ro, Seongsan-eup, Seogwipo-si",
      lat: 33.42369,
      lng: 126.9296,
      coordinateType: "entrance",
      visitability: "public",
      officialSourceIds: ["visit-jeju-seopjikoji"],
      operationalFacts: [
        { kind: "admission", label: "Cost", value: "No general admission listed; parking charges apply", sourceId: "visit-jeju-seopjikoji", checkedAt: CHECKED_AT, volatility: "medium" },
      ],
    },
    {
      slug: "handam-coastal-trail",
      name: "Handam Coastal Trail",
      koreanName: "한담해안산책로",
      region: "jeju",
      area: "Aewol-eup, Jeju City",
      officialAddress: "Aewol-ri to Gwakji, Aewol-eup, Jeju-si",
      lat: 33.4653,
      lng: 126.3079,
      coordinateType: "center",
      visitability: "public",
      officialSourceIds: ["kto-handam"],
      operationalFacts: [
        { kind: "admission", label: "Trail", value: "Open year-round · free", sourceId: "kto-handam", checkedAt: CHECKED_AT, volatility: "low" },
      ],
    },
  ],
  evidence: [
    {
      id: "netflix-wlgyt-title",
      publisher: "Netflix",
      title: "When Life Gives You Tangerines",
      url: "https://www.netflix.com/title/81681535",
      sourceTier: "A",
      sourceType: "official-title",
      supports: ["Official title and series identity"],
      accessedAt: CHECKED_AT,
      language: "en",
    },
    {
      id: "kto-wlgyt-filming",
      publisher: "Korea Tourism Organization",
      title: "Jeju feature identifying Seongsan as a filming location",
      url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=222085",
      sourceTier: "A",
      sourceType: "filming",
      supports: ["Seongsan Ilchulbong is a filming location for the series"],
      accessedAt: CHECKED_AT,
      language: "en",
    },
    {
      id: "unesco-haenyeo",
      publisher: "UNESCO",
      title: "Culture of Jeju Haenyeo",
      url: "https://ich.unesco.org/en/RL/culture-of-jeju-haenyeo-women-divers-01068?RL=01068",
      sourceTier: "A",
      sourceType: "culture",
      supports: ["Haenyeo knowledge, community organization and transmission"],
      accessedAt: CHECKED_AT,
      language: "en",
    },
    {
      id: "kto-haenyeo-museum",
      publisher: "VISITKOREA",
      title: "Jeju Haenyeo Museum",
      url: "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=103315",
      sourceTier: "A",
      sourceType: "place-operations",
      supports: ["Museum exhibits, address, hours, closures and admission"],
      accessedAt: CHECKED_AT,
      language: "en",
    },
    {
      id: "visit-jeju-seongsan",
      publisher: "Visit Jeju",
      title: "Seongsan Ilchulbong",
      url: "https://www.visitjeju.net/en/detail/view?contentsid=CONT_000000000500349&menuId=DOM_000001703010002000",
      sourceTier: "A",
      sourceType: "place-operations",
      supports: ["Address, seasonal access, closure and admission"],
      accessedAt: CHECKED_AT,
      language: "en",
    },
    {
      id: "visit-jeju-seopjikoji",
      publisher: "Visit Jeju",
      title: "Seopjikoji",
      url: "https://m.visitjeju.net/en/detail/view?contentsid=CONT_000000000500343&menuId=DOM_700000000010774",
      sourceTier: "A",
      sourceType: "place-operations",
      supports: ["Address, public access and eastern-coast context"],
      accessedAt: CHECKED_AT,
      language: "en",
    },
    {
      id: "kto-handam",
      publisher: "VISITKOREA",
      title: "Handam Coastal Trail",
      url: "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=113111",
      sourceTier: "A",
      sourceType: "place-operations",
      supports: ["Trail length, year-round access and admission"],
      accessedAt: CHECKED_AT,
      language: "en",
    },
  ],
  tripCuts: {
    "east-jeju": [
      { timeLabel: "Morning", title: "Jeju Haenyeo Museum", note: "Understand the work before seeing the coast." },
      { timeLabel: "Midday", title: "Local lunch", note: "Choose what is open; avoid chasing one fragile must-book list." },
      { timeLabel: "Afternoon", title: "Seongsan Ilchulbong", note: "Choose the free base or paid summit for your weather and mobility." },
      { timeLabel: "If the day has room", title: "Seopjikoji", note: "Let the coast finish the day, or stop without guilt.", optional: true },
    ],
    "west-jeju": [
      { timeLabel: "Late afternoon", title: "Arrive at Handam Coastal Trail", note: "Start at Handam on the map and check your return transport first." },
      { timeLabel: "Golden hour", title: "Handam Coastal Trail", note: "Walk one coast slowly; this is an editorial pairing, not a filming claim." },
      { timeLabel: "Finish", title: "Optional walk toward Gwakji", note: "Return to your Handam starting point according to weather, daylight and your return buffer.", optional: true },
    ],
  },
  culturalActions: [
    {
      title: "Haenyeo are a working community",
      context: "Diving is the visible part of shared knowledge, rules and family survival.",
      action: "Learn first, keep distance from active work areas, and never request a staged photo.",
    },
    {
      title: "The title is a thank-you",
      context: "The Korean title carries the sense of ‘thank you for all your hard work.’",
      action: "Notice the labor behind a meal, field and family business instead of collecting tangerine props.",
    },
    {
      title: "Distance is part of Jeju",
      context: "Transfers, coast roads and weather stretch a small-island map.",
      action: "Choose one emotional thread and leave the other coast for another day.",
    },
  ],
  realityChecks: [
    { label: "Series premise and Jeju setting", status: "Netflix official sources", state: "confirmed" },
    { label: "Seongsan as a filming location", status: "Confirmed by KTO", state: "confirmed" },
    { label: "Exact Seongsan scene and camera position", status: "Not confirmed · omitted", state: "not-confirmed" },
    { label: "Seopjikoji and Handam", status: "Editorial pairings · no filming claim", state: "editorial" },
    { label: "K-SPOT on-site visit", status: "Not yet conducted", state: "not-confirmed" },
  ],
  sources: [
    "netflix-wlgyt-title",
    "kto-wlgyt-filming",
    "unesco-haenyeo",
    "kto-haenyeo-museum",
    "visit-jeju-seongsan",
    "visit-jeju-seopjikoji",
    "kto-handam",
  ],
  seo: {
    title: "When Life Gives You Tangerines Jeju Guide: What to Experience",
    description:
      "Choose an East or West Jeju experience through When Life Gives You Tangerines, with one verified filming location, haenyeo context and a practical trip cut.",
    keywords: [
      "when life gives you tangerines jeju filming location",
      "when life gives you tangerines travel guide",
      "jeju haenyeo museum",
      "seongsan filming location",
    ],
  },
};

export const culinaryClassWarsLens: KoreaLensRecord = {
  slug: "culinary-class-wars",
  workSlug: "culinary-class-wars",
  status: "review",
  title: "Culinary Class Wars — The Korean Table After the Competition",
  originalTitle: "흑백요리사",
  dek: "Understand the range of Korean dining shown by the competition, then build one meal you can actually enjoy.",
  lensThesis: [
    "Culinary Class Wars uses rank as drama, but every round returns to whether technique serves taste and whether a cook can make a clear decision under pressure.",
    "Outside the studio, Korean dining is not divided neatly into famous and authentic. Choose one format, check its current rules and taste what is actually being served.",
  ],
  moments: [
    {
      title: "Blind judgment after visible rank",
      spoilerLabel: "Format only",
      context: "The competition introduces cooks through status, then repeatedly asks judges to respond to the plate itself.",
      whyItStays: "Recognition creates expectation, while tasting still has to support it.",
      reality: "A television reputation explains demand; it does not guarantee today's menu, service or fit for your group.",
    },
    {
      title: "Specialists under pressure",
      spoilerLabel: "Participant context",
      context: "Anonymous challengers and established chefs both rely on repetition, technique and a clear food decision.",
      whyItStays: "The show makes craft visible beyond credentials.",
      reality: "Look for what a market stall or restaurant does repeatedly well instead of collecting the longest list of names.",
    },
  ],
  spoilerLevel: "light",
  durationLabel: "2–4 hours",
  heroMediaId: "gwangjang-market",
  secondaryMediaId: "hero-food",
  presentation: {
    mediaFocus: {
      hero: "50% 48%",
      secondary: "50% 50%",
      experiences: {
        "gwangjang-market": "50% 45%",
      },
    },
    editionLabel: "KOREA THROUGH THE SCREEN · SEOUL 02",
    placeLabel: "Seoul table",
    proposition: "Choose the table you can enter well.",
    heroIntro: "The competition made status part of the spectacle. Your Seoul meal can pay attention to craft without copying the ranking.",
    heroAlt: "Gwangjang Market food arcade in Seoul",
    secondaryAlt: "Street food in Seoul",
    fieldNote: "THE SEOUL TABLE NOTE",
    fieldNoteTitle: "CRAFT AFTER\nTHE RANKING",
    fieldNoteTags: "MARKET · CHEF · BOOKING · TASTE",
    collageNote: "KOREA LENS / SEOUL 02",
    collageNoteTitle: "One table.\nOne clear decision.",
    collageNoteTags: "ACCESS · CRAFT · CONTEXT",
    mediaFlag: "02 · REAL SEOUL",
    stampLabel: "SEOUL",
    stampRoute: "SCREEN TO TABLE",
    choiceEyebrow: "CHOOSE THE MEAL BEFORE THE NAMES",
    choiceTitle: "Which table fits your day?",
    choiceHelp: "The two cuts are alternatives. Build around the table you can actually enter.",
    thesisTitle: "See the craft after the competition.",
    thesisCta: "Take this Lens to the table",
    experienceTitle: "Places and visit conditions for your chosen day",
    experienceHelp: "A market, a cast-linked table and a practical Plan B carry different evidence and booking conditions.",
    tripCutTitle: "Give one meal the whole frame.",
    tripCutIntro: "Choose the market or the reservation. Do not cross Seoul to complete a checklist.",
    actionTitle: "Let the show change how you eat.",
    actionHelp: "Current information and considerate behavior matter more than television reputation.",
    realityTitle: "Separate the show connection from today's table.",
    realityIntro: "Restaurant operation, menus, chef presence and availability can change after publication.",
    nextTitle: "Continue through Seoul with one useful connection.",
    nextLinks: [
      { eyebrow: "Plan the table you can enter", label: "Read the restaurant booking guide", href: "/guide/booking-restaurants-catchtable", destination: "booking_guide" },
      { eyebrow: "Connect more titles", label: "Find My Korea Lens", href: "/planner", destination: "my_lens" },
    ],
  },
  lastEditorialReview: "2026-09-08",
  fieldChecked: false,
  choices: [
    {
      id: "market-seoul",
      number: "01",
      label: "Market Lens",
      eyebrow: "Flexible and public",
      feeling: "Access and variety",
      promise: "Taste several foods at Gwangjang Market without booking a restaurant table.",
      cue: "MARKET · EVERYDAY FOOD · FLEXIBILITY",
      signals: ["market", "everyday food", "flexibility"],
      experienceIds: ["gwangjang-market", "market-plan-b"],
      durationLabel: "2–3 hours",
      choiceNote: "Choose this if access, variety and market behavior matter more than collecting chef names.",
      routeSummary: "Market orientation → one focused tasting → leave with room",
      isPrimary: true,
    },
    {
      id: "chef-table-seoul",
      number: "02",
      label: "Chef-Table Lens",
      eyebrow: "Reservation first",
      feeling: "One chef-led meal",
      promise: "Let one confirmed reservation be the event, then keep the rest of the day nearby.",
      cue: "BOOKING · CRAFT · ONE NEIGHBORHOOD",
      signals: ["reservation", "chef craft", "slow meal"],
      experienceIds: ["trid-table", "market-plan-b"],
      durationLabel: "3–4 hours",
      choiceNote: "Choose this only after a live booking confirms the table, menu and terms.",
      routeSummary: "Confirmed table → the meal → one nearby finish",
      isPrimary: false,
    },
  ],
  experiences: [
    {
      id: "gwangjang-market",
      placeSlug: "gwangjang-market",
      connectionType: "cultural-context",
      evidenceIds: ["visitkorea-gwangjang"],
      badge: "Cultural context",
      contextLabel: "Public market · No filming claim",
      whyHere: "Gwangjang shows market food as a living system: small vendors, repeated specialties, shared seating and fast decisions.",
      screenContext: "K-SPOT has not found an official source confirming the market as a filming location for this series. It is a cultural context and a practical alternative to a hard-to-book restaurant.",
      travelerDecision: "Walk one lane before ordering, choose one or two foods you want, and ask before filming a vendor at close range.",
      visitDecisions: [
        "Food-street and general-market hours differ; individual vendors set their own schedule.",
        "Shared seating should keep moving during busy periods.",
        "Crowding and sensory intensity are part of a working market.",
      ],
      isOptional: false,
      imageSlug: "gwangjang-market",
    },
    {
      id: "trid-table",
      placeSlug: "trid-cheongdam",
      connectionType: "cultural-context",
      evidenceIds: ["netflix-ccw-season-one", "catchtable-ccw"],
      badge: "Cast-linked venue",
      contextLabel: "Reservation-dependent · Not a filming claim",
      whyHere: "Netflix Tudum links Season 1 participant Triple Star to Trid, making it a verified participant connection rather than a filming location.",
      screenContext: "The connection does not guarantee a particular chef, menu or dish seen on screen. The live booking page is the source for today's operation.",
      travelerDecision: "Confirm the date, menu, deposit and cancellation terms before building the day around this table.",
      visitDecisions: [
        "Open the restaurant's live booking source before planning transport.",
        "Disclose dietary needs before the visit.",
        "Keep the rest of the day in the immediate neighborhood.",
      ],
      isOptional: false,
    },
    {
      id: "market-plan-b",
      placeSlug: "current-area-plan-b",
      connectionType: "editorial-pairing",
      evidenceIds: ["catchtable-ccw"],
      badge: "Travel decision",
      contextLabel: "Live availability · No static promise",
      whyHere: "A failed reservation should lead to a nearby table that suits the group now, even when it has no television connection.",
      screenContext: "This is an editorial decision tool, not a filming or cast connection.",
      travelerDecision: "Check what is open, suitable for the group and close to the current area before checking fame.",
      visitDecisions: [
        "Check allergies, children, mobility and budget first.",
        "Prefer a short walk or one simple transit leg.",
        "Choose a dish or technique you want to understand.",
      ],
      isOptional: true,
    },
  ],
  places: [
    {
      slug: "gwangjang-market",
      name: "Gwangjang Market",
      koreanName: "광장시장",
      region: "seoul",
      area: "Jongno-gu, Seoul",
      officialAddress: "88 Changgyeonggung-ro, Jongno-gu, Seoul",
      lat: 37.56978,
      lng: 127.00065,
      coordinateType: "entrance",
      visitability: "public",
      officialSourceIds: ["visitkorea-gwangjang"],
      operationalFacts: [
        { kind: "hours", label: "Food street", value: "Official listing currently notes 09:00–23:00; stalls vary", sourceId: "visitkorea-gwangjang", checkedAt: "2026-09-08", volatility: "high" },
        { kind: "closure", label: "General market", value: "Official listing currently notes Sunday closure; verify before travel", sourceId: "visitkorea-gwangjang", checkedAt: "2026-09-08", volatility: "high" },
      ],
    },
    {
      slug: "trid-cheongdam",
      name: "One verified chef table — Trid",
      koreanName: "트리드",
      region: "seoul",
      area: "Cheongdam-dong, Seoul",
      officialAddress: "Confirm the current address on the live booking page",
      lat: 37.526708,
      lng: 127.0416917,
      coordinateType: "approximate",
      visitability: "dynamic",
      officialSourceIds: ["catchtable-ccw"],
      operationalFacts: [
        { kind: "hours", label: "Booking", value: "Menu, price, availability and cancellation terms are live and not guaranteed by K-SPOT", sourceId: "catchtable-ccw", checkedAt: "2026-09-08", volatility: "high" },
      ],
    },
    {
      slug: "current-area-plan-b",
      name: "A verified Plan B",
      koreanName: "현재 위치의 대안",
      region: "seoul",
      area: "Your current Seoul neighborhood",
      officialAddress: "Choose only after checking same-day operation",
      coordinateType: "approximate",
      visitability: "dynamic",
      officialSourceIds: ["catchtable-ccw"],
      operationalFacts: [],
    },
  ],
  evidence: [
    { id: "netflix-ccw-season-one", publisher: "Netflix Tudum", title: "Culinary Class Wars Season 1 format and participant links", url: "https://www.netflix.com/tudum/articles/culinary-class-wars-season-1-release-date-news", sourceTier: "A", sourceType: "official-title", supports: ["Season 1 format", "participant-to-restaurant examples"], accessedAt: "2026-09-08", language: "en" },
    { id: "visitkorea-gwangjang", publisher: "VISITKOREA", title: "Gwangjang Market", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=106345", sourceTier: "A", sourceType: "place-operations", supports: ["market context", "address", "published hours"], accessedAt: "2026-09-08", language: "en" },
    { id: "catchtable-ccw", publisher: "CATCHTABLE", title: "Restaurants behind Culinary Class Wars chefs", url: "https://www.catchtable.net/discovery/the-restaurants-behind-culinary-class-war-chefs.html", sourceTier: "B", sourceType: "place-operations", supports: ["current participant discovery", "live booking decision"], accessedAt: "2026-09-08", language: "en" },
    { id: "netflix-ccw-title", publisher: "Netflix", title: "Culinary Class Wars", url: "https://www.netflix.com/title/81728365", sourceTier: "A", sourceType: "official-title", supports: ["official title"], accessedAt: "2026-09-08", language: "en" },
  ],
  tripCuts: {
    "market-seoul": [
      { timeLabel: "Opening", title: "Gwangjang Market", note: "Walk one lane before choosing." },
      { timeLabel: "Middle", title: "One focused tasting", note: "Sit, taste and notice the specialist." },
      { timeLabel: "Ending", title: "Leave with room", note: "Continue the day outside the market." },
    ],
    "chef-table-seoul": [
      { timeLabel: "Opening", title: "Confirmed table", note: "Read the current menu and terms." },
      { timeLabel: "Middle", title: "The meal", note: "Let it be the event, not a checkpoint." },
      { timeLabel: "Ending", title: "Nearby finish", note: "Choose one walk, tea or drink in the same area." },
    ],
  },
  culturalActions: [
    { title: "Reputation is context, not proof", context: "A television appearance can explain demand but cannot guarantee today's service or personal fit.", action: "Use the show to form a question, then use current restaurant information to decide." },
    { title: "A nickname is not a lesser craft", context: "Season 1 hid many cooks behind Black Spoon nicknames while asking viewers to look beyond credentials.", action: "Ask what a place repeats well before asking whether it is famous." },
    { title: "A reservation is a commitment", context: "Small restaurants protect ingredients and seats through deposits and timed service.", action: "Read the terms, arrive on time and cancel through the proper channel." },
  ],
  realityChecks: [
    { label: "Season 1 premise and 100-chef format", status: "Confirmed by Netflix official sources", state: "confirmed" },
    { label: "Participant-to-restaurant examples", status: "Confirmed; current operation still requires a live check", state: "confirmed" },
    { label: "Gwangjang Market as a filming location", status: "Not claimed · cultural context only", state: "editorial" },
    { label: "Current menu, chef presence, price and availability", status: "Dynamic · not guaranteed", state: "not-confirmed" },
    { label: "K-SPOT on-site visit", status: "Not yet conducted", state: "not-confirmed" },
  ],
  sources: ["netflix-ccw-season-one", "netflix-ccw-title", "visitkorea-gwangjang", "catchtable-ccw"],
  seo: {
    title: "Culinary Class Wars Seoul Food Guide: Market or Chef Table",
    description: "Choose a market or reservation-led Seoul food experience through Culinary Class Wars, with honest connection labels and a practical free Trip Cut.",
    keywords: ["Culinary Class Wars restaurants", "Gwangjang Market food guide", "Culinary Class Wars Seoul travel"],
  },
};

export const squidGameLens: KoreaLensRecord = {
  slug: "squid-game",
  workSlug: "squid-game",
  status: "review",
  title: "Squid Game — Seoul Beneath the Game",
  originalTitle: "오징어 게임",
  dek: "Find the public Seoul around the series without treating homes, commuters or dismantled sets as attractions.",
  lensThesis: [
    "The series begins in ordinary places: a station platform, a neighborhood street, a park and a home. The game world feels impossible because the city outside it feels socially recognizable.",
    "Public transport is still working infrastructure and Ssangmun-dong is still a living neighborhood. Evidence and access must both shape the visit.",
  ],
  moments: [
    {
      title: "The recruiter on an ordinary platform",
      spoilerLabel: "Premise only",
      context: "A familiar public-transit space becomes the entry point to an impossible private game.",
      whyItStays: "The contrast works because the platform still feels like everyday Seoul.",
      reality: "Netflix names Seoul Forest Station and a Seoul city article names Yangjae Citizen's Forest Station. Both are active infrastructure rather than reenactment sets.",
    },
    {
      title: "The neighborhood outside the game",
      spoilerLabel: "Premise only",
      context: "Homes, small businesses and steep northern-Seoul streets ground the story's financial pressure in ordinary city life.",
      whyItStays: "The social setting matters more than one doorway.",
      reality: "Use the broader district and public commercial streets; private-home pins stay outside the Lens.",
    },
  ],
  spoilerLevel: "light",
  durationLabel: "2–4 hours",
  heroMediaId: "seoul-forest-station",
  secondaryMediaId: "namsan-seoul-tower",
  presentation: {
    mediaFocus: {
      hero: "50% 52%",
      secondary: "50% 50%",
      experiences: {
        "seoul-forest-station": "50% 52%",
        "namsan-optional": "50% 42%",
      },
    },
    editionLabel: "KOREA THROUGH THE SCREEN · SEOUL 03",
    placeLabel: "Seoul",
    proposition: "Stay with the city outside the game.",
    heroIntro: "One exact station, one broader neighborhood and one public landscape are three different kinds of screen connection.",
    heroAlt: "Seoul Forest Station platform in Seoul",
    secondaryAlt: "Namsan in central Seoul",
    fieldNote: "THE SEOUL FIELD NOTE",
    fieldNoteTitle: "THE CITY\nOUTSIDE THE GAME",
    fieldNoteTags: "TRANSIT · HOME · ACCESS · RESPECT",
    collageNote: "KOREA LENS / SEOUL 03",
    collageNoteTitle: "Follow the evidence.\nLeave homes quiet.",
    collageNoteTags: "PUBLIC · PRECISE · RESPONSIBLE",
    mediaFlag: "03 · PUBLIC SEOUL",
    stampLabel: "SEOUL",
    stampRoute: "SCREEN TO CITY",
    choiceEyebrow: "CHOOSE THE TRIP BEFORE THE PLACES",
    choiceTitle: "Which Seoul stayed with you?",
    choiceHelp: "Choose one district. Crossing the city does not make either connection more meaningful.",
    thesisTitle: "See the ordinary city beneath the spectacle.",
    thesisCta: "Take this Lens into public Seoul",
    experienceTitle: "Three stops. Three different kinds of truth.",
    experienceHelp: "A familiar name is not enough; every place needs both an evidence label and an access label.",
    tripCutTitle: "One district is enough for one good cut.",
    tripCutIntro: "Keep the exact connection brief, then move into public space without collecting private pins.",
    actionTitle: "Let the series change how you visit.",
    actionHelp: "Infrastructure, neighborhoods and temporary sets require different travel decisions.",
    realityTitle: "Filmed here does not always mean visit here.",
    realityIntro: "Sets can disappear, islands can remain private and an area label can be more responsible than a pin.",
    nextTitle: "Continue through Seoul without chasing every frame.",
    nextLinks: [
      { eyebrow: "Move through the city well", label: "Read the transit guide", href: "/guide/tmoney-and-subway", destination: "transit_guide" },
      { eyebrow: "Connect more titles", label: "Find My Korea Lens", href: "/planner", destination: "my_lens" },
    ],
  },
  lastEditorialReview: "2026-09-08",
  fieldChecked: false,
  choices: [
    {
      id: "transit-seoul",
      number: "01",
      label: "Transit Lens",
      eyebrow: "Exact public connection",
      feeling: "The station encounter",
      promise: "Keep one confirmed screen connection brief, then continue into a public park and neighborhood.",
      cue: "STATION · PARK · SEONGSU",
      signals: ["transit", "exact place", "public space"],
      experienceIds: ["seoul-forest-station", "namsan-optional"],
      durationLabel: "2–4 hours",
      choiceNote: "Choose this if the recruiter scene is your strongest memory.",
      routeSummary: "Seoul Forest Station → Seoul Forest → Seongsu",
      isPrimary: true,
    },
    {
      id: "neighborhood-seoul",
      number: "02",
      label: "Neighborhood Lens",
      eyebrow: "Broader-area context",
      feeling: "Gi-hun's everyday Seoul",
      promise: "Use public shops and cafés as the anchor and keep homes and school routes out of the visit.",
      cue: "SSANGMUN · PUBLIC SHOPS · QUIET HOMES",
      signals: ["neighborhood", "everyday life", "responsible access"],
      experienceIds: ["ssangnidan-gil", "namsan-optional"],
      durationLabel: "2–3 hours",
      choiceNote: "Choose this if the ordinary neighborhood outside the game stayed with you.",
      routeSummary: "Ssangmun Station → Ssangnidan-gil → leave homes quiet",
      isPrimary: false,
    },
  ],
  experiences: [
    {
      id: "seoul-forest-station",
      placeSlug: "seoul-forest-station",
      connectionType: "exact",
      evidenceIds: ["netflix-squid-locations", "seoul-mediahub-squid"],
      badge: "Exact place",
      contextLabel: "Sources disagree · Active transit",
      whyHere: "Netflix Tudum names Seoul Forest Station for the scene where the recruiter challenges Gi-hun to ddakji. A Seoul Metropolitan Government article names Yangjae Citizen's Forest Station instead. Both are working stations, and we could not settle which one is right.",
      screenContext: "The exact connection is also a working platform. Passenger movement and station instructions always take priority.",
      travelerDecision: "Look briefly, keep moving with passenger flow and continue above ground rather than waiting for an empty frame.",
      visitDecisions: [
        "Do not spread game pieces or stage slaps on the platform.",
        "Do not block doors or photograph commuters at close range.",
        "Continue to Seoul Forest and Seongsu as editorial public-space pairings.",
      ],
      isOptional: false,
      imageSlug: "seoul-forest-station",
    },
    {
      id: "ssangnidan-gil",
      placeSlug: "ssangnidan-gil",
      connectionType: "cultural-context",
      evidenceIds: ["netflix-squid-locations", "visitseoul-ssangnidan"],
      badge: "Exact area",
      contextLabel: "Confirmed district · Visitor-safe anchor",
      whyHere: "Netflix identifies Ssangmun-dong as a filming area. K-SPOT uses Ssangnidan-gil as a public commercial anchor within that broader district.",
      screenContext: "The commercial street is not presented as an exact scene, and fan-posted home addresses do not belong in the route.",
      travelerDecision: "Stay with public shops, cafés and the broad neighborhood atmosphere, then leave residential entrances quiet.",
      visitDecisions: [
        "Use Line 4 Ssangmun Station as the public arrival point.",
        "Do not collect or share door numbers from fan maps.",
        "Keep reenactments away from residents and school routes.",
      ],
      isOptional: false,
    },
    {
      id: "namsan-optional",
      placeSlug: "namsan-park",
      connectionType: "exact",
      evidenceIds: ["netflix-squid-locations", "visitseoul-namsan"],
      badge: "Confirmed public location",
      contextLabel: "Exact scene not identified · Optional",
      whyHere: "Netflix lists Namsan Mountain Park among the series' Seoul filming locations without naming an exact scene or camera position.",
      screenContext: "The evidence supports the public location, not a precise frame match.",
      travelerDecision: "Add it only if weather, walking conditions and your remaining time make a separate late-day choice sensible.",
      visitDecisions: [
        "The park and managed facilities may keep different schedules.",
        "Skip it if the selected district already made a complete visit.",
        "Check current facility information separately.",
      ],
      isOptional: true,
      imageSlug: "namsan-seoul-tower",
    },
  ],
  places: [
    {
      slug: "seoul-forest-station",
      name: "Seoul Forest Station",
      koreanName: "서울숲역",
      region: "seoul",
      area: "Seongdong-gu, Seoul",
      officialAddress: "Seoul Forest Station, Suin-Bundang Line",
      lat: 37.543647,
      lng: 127.044686,
      coordinateType: "center",
      visitability: "public",
      officialSourceIds: ["netflix-squid-locations"],
      operationalFacts: [
        { kind: "transit", label: "Access", value: "Working Suin-Bundang Line station; standard subway fare", sourceId: "netflix-squid-locations", checkedAt: "2026-09-08", volatility: "medium" },
      ],
    },
    {
      slug: "ssangnidan-gil",
      name: "Ssangnidan-gil",
      koreanName: "쌍리단길",
      region: "seoul",
      area: "Ssangmun-dong and Chang-dong, Seoul",
      officialAddress: "Broad commercial area near Ssangmun Station",
      lat: 37.65293,
      lng: 127.02494,
      coordinateType: "approximate",
      visitability: "public",
      officialSourceIds: ["visitseoul-ssangnidan"],
      operationalFacts: [
        { kind: "transit", label: "Public anchor", value: "Seoul Tourism currently lists Line 4 Ssangmun Station Exit 1, about 290 m", sourceId: "visitseoul-ssangnidan", checkedAt: "2026-09-08", volatility: "medium" },
      ],
    },
    {
      slug: "namsan-park",
      name: "Namsan Park",
      koreanName: "남산공원",
      region: "seoul",
      area: "Central Seoul",
      officialAddress: "Namsan Park, Seoul",
      lat: 37.55127,
      lng: 126.98828,
      coordinateType: "center",
      visitability: "public",
      officialSourceIds: ["visitseoul-namsan"],
      operationalFacts: [
        { kind: "admission", label: "General admission", value: "Seoul Tourism currently lists the park as free; managed facilities vary", sourceId: "visitseoul-namsan", checkedAt: "2026-09-08", volatility: "medium" },
      ],
    },
  ],
  evidence: [
    { id: "netflix-squid-title", publisher: "Netflix", title: "Squid Game", url: "https://www.netflix.com/title/81040344", sourceTier: "A", sourceType: "official-title", supports: ["official title"], accessedAt: "2026-09-08", language: "en" },
    { id: "netflix-squid-locations", publisher: "Netflix Tudum", title: "Squid Game filming locations guide", url: "https://www.netflix.com/tudum/articles/squid-game-locations-guide", sourceTier: "A", sourceType: "filming", supports: ["Seoul Forest Station", "Ssangmun-dong", "Namsan Park", "dismantled sets", "private island"], accessedAt: "2026-09-08", language: "en" },
    { id: "seoul-mediahub-squid", publisher: "Seoul Metropolitan Government (Seoul Sarang)", title: "Squid Game filming locations found in Seoul", url: "https://mediahub.seoul.go.kr/archives/2003156", sourceTier: "A", sourceType: "filming", supports: ["Yangjae Citizen's Forest Station named for the ddakji scene"], accessedAt: "2026-12-21", language: "ko" },
    { id: "visitseoul-ssangnidan", publisher: "Seoul Tourism Organization", title: "Ssangnidan-gil", url: "https://english.visitseoul.net/shopping/Ssangnidangil/ENP041787", sourceTier: "A", sourceType: "place-operations", supports: ["public commercial anchor", "transit"], accessedAt: "2026-09-08", language: "en" },
    { id: "visitseoul-forest", publisher: "Seoul Tourism Organization", title: "Seoul Forest", url: "https://english.visitseoul.net/attractions/Seoul-Forest/ENP001838", sourceTier: "A", sourceType: "place-operations", supports: ["public park continuation"], accessedAt: "2026-09-08", language: "en" },
    { id: "visitseoul-namsan", publisher: "Seoul Tourism Organization", title: "Namsan Park", url: "https://english.visitseoul.net/nature/NamsanPark/ENP003631", sourceTier: "A", sourceType: "place-operations", supports: ["public access", "general admission"], accessedAt: "2026-12-20", language: "en" },
  ],
  tripCuts: {
    "transit-seoul": [
      { timeLabel: "Opening", title: "Seoul Forest Station", note: "See the station Netflix names, briefly." },
      { timeLabel: "Middle", title: "Seoul Forest", note: "Move from transit into public space." },
      { timeLabel: "Ending", title: "Seongsu", note: "Finish with one street, café or workshop area." },
    ],
    "neighborhood-seoul": [
      { timeLabel: "Opening", title: "Ssangmun Station", note: "Enter through public transit." },
      { timeLabel: "Middle", title: "Ssangnidan-gil", note: "Use shops and cafés as the public anchor." },
      { timeLabel: "Ending", title: "Leave the homes quiet", note: "End without collecting private pins." },
    ],
  },
  culturalActions: [
    { title: "A platform is infrastructure", context: "The exact screen connection is where commuters transfer, wait and board.", action: "Keep the station visit brief and let passenger flow decide where you stand." },
    { title: "An area can be more honest than a pin", context: "Ssangmun-dong gives social context while a private-home coordinate adds intrusion.", action: "Use a public commercial street as the anchor." },
    { title: "Sets are temporary", context: "Production spaces can be dismantled while online lists continue to circulate.", action: "Check visitability separately from filming evidence." },
  ],
  realityChecks: [
    { label: "Recruiter scene station", status: "Netflix names Seoul Forest Station; Seoul city names Yangjae Citizen's Forest Station", state: "editorial" },
    { label: "Ssangmun-dong as a filming district", status: "Confirmed; exact homes are not published", state: "confirmed" },
    { label: "Namsan Park as a filming location", status: "Confirmed · exact scene not identified", state: "confirmed" },
    { label: "Daejeon game sets", status: "Dismantled · do not route", state: "not-confirmed" },
    { label: "Seongapdo", status: "Private and inaccessible · do not route", state: "not-confirmed" },
    { label: "Jeju filming", status: "None according to the official guide", state: "not-confirmed" },
    { label: "K-SPOT on-site visit", status: "Not yet conducted", state: "not-confirmed" },
  ],
  sources: ["netflix-squid-title", "netflix-squid-locations", "seoul-mediahub-squid", "visitseoul-ssangnidan", "visitseoul-forest", "visitseoul-namsan"],
  seo: {
    title: "Squid Game Seoul Locations: A Responsible Public-Space Guide",
    description: "Choose a Seoul Forest or Ssangmun experience through Squid Game, with clear filming evidence, access labels and a practical free Trip Cut.",
    keywords: ["Squid Game filming locations Seoul", "Seoul Forest Station Squid Game", "Ssangmun-dong Squid Game"],
  },
};

function assertUnique(values: string[], label: string) {
  if (new Set(values).size !== values.length) {
    throw new Error(`Duplicate ${label}: ${values.join(", ")}`);
  }
}

function validateKoreaLensRecord(lens: KoreaLensRecord) {
  if (lens.slug !== lens.workSlug) throw new Error(`Korea Lens workSlug mismatch: ${lens.slug}`);
  if (lens.choices.length < 2) throw new Error(`Korea Lens needs at least two choices: ${lens.slug}`);
  if (!lens.presentation.mediaFocus.hero || !lens.presentation.mediaFocus.secondary) {
    throw new Error(`Korea Lens media focus is incomplete: ${lens.slug}`);
  }

  const choiceIds = lens.choices.map((choice) => choice.id);
  const experienceIds = lens.experiences.map((experience) => experience.id);
  const placeIds = lens.places.map((place) => place.slug);
  const evidenceIds = lens.evidence.map((evidence) => evidence.id);
  assertUnique(choiceIds, `${lens.slug} choice ids`);
  assertUnique(experienceIds, `${lens.slug} experience ids`);
  assertUnique(placeIds, `${lens.slug} place ids`);
  assertUnique(evidenceIds, `${lens.slug} evidence ids`);

  const experienceSet = new Set(experienceIds);
  const placeSet = new Set(placeIds);
  const evidenceSet = new Set(evidenceIds);

  for (const choice of lens.choices) {
    if (!lens.tripCuts[choice.id]?.length) throw new Error(`Missing ${lens.slug} trip cut: ${choice.id}`);
    for (const id of choice.experienceIds) {
      if (!experienceSet.has(id)) throw new Error(`Missing ${lens.slug} choice experience: ${id}`);
    }
  }
  for (const experience of lens.experiences) {
    if (!placeSet.has(experience.placeSlug)) throw new Error(`Missing ${lens.slug} place: ${experience.placeSlug}`);
    for (const id of experience.evidenceIds) {
      if (!evidenceSet.has(id)) throw new Error(`Missing ${lens.slug} experience evidence: ${id}`);
    }
  }
  for (const place of lens.places) {
    for (const id of [...place.officialSourceIds, ...place.operationalFacts.map((fact) => fact.sourceId)]) {
      if (!evidenceSet.has(id)) throw new Error(`Missing ${lens.slug} place evidence: ${id}`);
    }
  }
  for (const id of lens.sources) {
    if (!evidenceSet.has(id)) throw new Error(`Missing ${lens.slug} source: ${id}`);
  }
  for (const id of Object.keys(lens.presentation.mediaFocus.experiences)) {
    if (!experienceSet.has(id)) throw new Error(`Unknown ${lens.slug} crop-focus experience: ${id}`);
  }
}

function validateKoreaLensCatalog(records: KoreaLensRecord[]): KoreaLensRecord[] {
  assertUnique(records.map((lens) => lens.slug), "Korea Lens slugs");
  records.forEach(validateKoreaLensRecord);
  return records;
}

export const KOREA_LENSES = validateKoreaLensCatalog([
  wlgYTJejuLens,
  culinaryClassWarsLens,
  squidGameLens,
  ...EXPANDED_KOREA_LENSES,
  ...VALUE_KOREA_LENSES,
  ...BASIC_UPGRADE_LENSES,
  ...MOVING_PACHINKO_LENSES,
  ...SCREEN_VISITS.map(slug => makeScreenLens(slug, "en")),
]);

export function getKoreaLens(slug: string): KoreaLensRecord | undefined {
  return KOREA_LENSES.find((lens) => lens.slug === slug);
}

export function placeForLens(lens: KoreaLensRecord, slug: string): PlaceRecord {
  const place = lens.places.find((item) => item.slug === slug);
  if (!place) throw new Error(`Missing Korea Lens place: ${slug}`);
  return place;
}

export function evidenceForLens(lens: KoreaLensRecord, id: string): EvidenceRecord {
  const evidence = lens.evidence.find((item) => item.id === id);
  if (!evidence) throw new Error(`Missing Korea Lens evidence: ${id}`);
  return evidence;
}
