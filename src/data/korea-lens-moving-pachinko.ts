import visits from "./moving-pachinko-visits.json";
import audit from "./basic-guide-review.json";
import { makeLens } from "./korea-lens-expanded";
import type { EvidenceRecord } from "./korea-lens";

const CONFIG = {
  moving: {
    originalTitle: "무빙", stamp: "SEOUL", hero: "bulgwangcheon-stream", secondary: "dongdaemun-market",
    places: ["dongdaemun-market", "bulgwangcheon-stream"], choices: ["market-return", "stream-return"],
    sources: [["moving-seoul", "dongdaemun-visitor"], ["moving-seoul", "bulgwangcheon-visitor"]],
    queries: ["동대문종합시장 서울 종로 266", "불광천 응암역"],
  },
  pachinko: {
    originalTitle: "파친코", stamp: "NONSAN", hero: "sunshine-studio", secondary: undefined,
    places: ["sunshine-studio"], choices: ["studio-unhurried", "studio-focused"],
    sources: [["pachinko-studio", "sunshine-operator", "sunshine-city"]], queries: ["선샤인스튜디오 논산 봉황로 90"],
  },
};

export const MOVING_PACHINKO_LENSES = (["moving", "pachinko"] as const).map(slug => {
  const t = visits.en[slug];
  const config = CONFIG[slug];
  const review = audit.reviews.find(item => item.slug === slug)!;
  return makeLens({
    visitScope: "stop", checkedAt: audit.checkedAt, exactMediaOnly: true,
    slug, title: t.title, originalTitle: config.originalTitle, placeLabel: t.place,
    editionLabel: "KOREA LENS · FREE SELF-GUIDED VISIT", proposition: t.hook, heroIntro: t.why,
    heroMediaId: config.hero, secondaryMediaId: config.secondary,
    fieldNoteTitle: t.fieldTitle, fieldNoteTags: "SCREEN MEMORY · YOUR OWN PACE",
    collageNoteTitle: t.options[0][0], collageNoteTags: "CLEAR START · CLEAR RETURN", mediaFlag: t.mediaFlag,
    stampLabel: config.stamp, stampRoute: "SCREEN TO PLACE",
    choiceTitle: t.choiceTitle, choiceHelp: t.choiceHelp,
    thesisTitle: "Why this place is worth your time", experienceTitle: "The screen connection, then your real visit",
    tripCutTitle: "From a clear start to a clear finish", tripCutIntro: t.journey,
    actionTitle: "Be a guest in the place behind the screen", actionHelp: t.limit,
    nextTitle: "Keep this visit with your other Korea memories", dek: t.why,
    lensThesis: [t.why, "Free self-guided visit. Admission, transport and food are separate. There is no matching paid edition for this route."],
    moments: [{ title: t.moment, spoilerLabel: "Light context", context: t.hook, whyItStays: t.why, reality: t.limit }],
    choices: config.choices.map((id, i) => ({
      id, number: `0${i + 1}`, label: t.options[i][0], eyebrow: "CHOOSE YOUR VISIT",
      feeling: t.options[i][2], promise: t.options[i][3], cue: "Local time; accommodation journeys are extra.",
      signals: [t.options[i][1]], durationLabel: t.options[i][1], choiceNote: t.options[i][3],
      experienceIds: [config.places[slug === "moving" ? i : 0]],
      routeSummary: i === 0 ? t.journey : t.shortJourney, isPrimary: i === 0,
    })),
    experiences: config.places.map((placeSlug, i) => ({
      id: placeSlug, placeSlug,
      connectionType: slug === "moving" ? "cultural-context" : "exact",
      evidenceIds: config.sources[i], badge: t.placeCopy[i].badge, contextLabel: t.place,
      whyHere: t.placeCopy[i].why, screenContext: t.placeCopy[i].screen, travelerDecision: t.placeCopy[i].decision,
      visitDecisions: [t.placeCopy[i].hours, t.cost, t.planB], isOptional: false, imageSlug: placeSlug,
    })),
    placeSeeds: config.places.map((place, i) => ({
      slug: place, sourceIds: config.sources[i], visitability: slug === "pachinko" ? "dynamic" : "public",
      override: { name: t.names[i], coordinateType: "approximate", navigationQuery: config.queries[i] },
      facts: slug === "pachinko" ? [
        { kind: "admission", label: "Admission", value: t.cost, sourceId: "sunshine-city", volatility: "high" },
        { kind: "hours", label: "Hours · confirm closure date", value: t.placeCopy[i].hours, sourceId: "sunshine-operator", volatility: "high" },
      ] : [],
    })),
    evidence: audit.sources.filter(source => review.sourceIds.includes(source.id)) as EvidenceRecord[],
    tripCuts: Object.fromEntries(config.choices.map((id, i) => [id, t.plans[i].map(([timeLabel, title, note]) => ({ timeLabel, title, note }))])),
    culturalActions: [{ title: "Follow the public visitor route", context: t.limit, action: "Respect signs, staff directions and people at work. A screen connection does not grant private access." }],
    realityChecks: [
      { label: "Screen connection", status: slug === "moving" ? "Reported areas only. Exact scene locations remain unverified." : "Specific evidence and unresolved locations are distinguished above", state: slug === "moving" ? "not-confirmed" : "confirmed" },
      { label: "Travel allowances", status: "Official base fares; editorial transfer and food allowances; actual date required", state: "editorial" },
      { label: "Field visit", status: "Not inspected; no exact entrance or indoor passage promised", state: "not-confirmed" },
    ],
    seo: { title: t.title, description: t.why, keywords: [config.originalTitle, slug, ...config.places] },
  });
});
