import { getBasicTravel } from "./basic-visit-travel";
import audit from "./basic-guide-review.json";
import { makeLens, type LensFrame } from "./korea-lens-expanded";
import type { EvidenceRecord, TripCutStop } from "./korea-lens";

type Option = { id: string; label: string; duration: string; fit: string; skip: string; places: string[]; plan: TripCutStop[] };
const OPTIONS: Record<string, Option[]> = {
  vincenzo: [
    { id: "plaza-and-market", label: "Geumga Plaza, then a market meal", duration: "2–3 hours locally", fit: "A compact Seoul half-day around the community at the heart of Vincenzo.", skip: "Market stalls vary. If the market is closed or walking feels too much, use the plaza-only option.", places: ["sewoon-cheonggye", "gwangjang-market"], plan: [
      { timeLabel: "START · EULJIRO 4-GA", title: "Navigate to Sewoon Cheonggye", note: "Use Exit 3 as the official tourism reference, then follow a current walking route to 160 Cheonggyecheon-ro. The official building pin is not a surveyed entrance." },
      { timeLabel: "ALLOW 30–45 MIN", title: "See the real Geumga Plaza exterior", note: "Look from permitted public areas. This is a working commercial building, not an open drama set; do not enter private rooms or assume rooftop access." },
      { timeLabel: "WALK · CONFIRM LIVE ROUTE", title: "Continue toward Gwangjang Market", note: "Use street-level public paths and current navigation. The map connects destinations for orientation; it is not a verified indoor or bridge passage." },
      { timeLabel: "ALLOW 45–60 MIN", title: "Choose lunch at an open market stall", note: "Check the displayed price, ingredients and seating before ordering. This food stop is a cultural pairing, not a filming claim. Pay vendors directly." },
      { timeLabel: "FINISH · JONGNO 5-GA", title: "Return to the subway", note: "Use the current route to Jongno 5-ga, Line 1. The local allowance includes a meal and browsing; hotel journeys and queues are extra." },
    ] },
    { id: "plaza-only", label: "Just the Geumga Plaza exterior", duration: "45–60 minutes locally", fit: "For a late start, less walking, or one memorable stop between other plans.", skip: "In heavy rain, postpone the exposed exterior visit. A closed terrace is not permission to find another way inside.", places: ["sewoon-cheonggye"], plan: [
      { timeLabel: "START", title: "Open the exact building destination", note: "Choose 세운청계상가 at 160 Cheonggyecheon-ro, not another building in the Sewoon complex." },
      { timeLabel: "KEEP", title: "The plaza exterior", note: "Pause in a permitted public area and keep business entrances clear. Do not add private interiors or an assumed roof visit." },
      { timeLabel: "SKIP → FINISH", title: "Skip the market; return to Euljiro 4-ga", note: "Rejoin your own Seoul plan at the station. There is no fixed rejoining time because your arrival and live transport are unknown." },
    ] },
  ],
  "winter-sonata": [
    { id: "island-unhurried", label: "Tree lanes, lunch and a slow island walk", duration: "3–4 hours on the island", fit: "For the first-love landscape with enough time to enjoy the real island.", skip: "Reserve the rest of your day for the journey. Do not bolt Yongpyong onto this island visit.", places: ["nami-island"], plan: [
      { timeLabel: "BEFORE LEAVING", title: "Arrange Gapyeong and the mainland wharf", note: "Check rail tickets plus a local bus or taxi from Gapyeong to the Nami wharf. Save a return connection. The island map pin is not a land-access entrance." },
      { timeLabel: "AT THE WHARF", title: "Buy admission and check the return ferry", note: "The operator lists adult regular admission KRW 19,000 including the return regular ferry. Confirm today’s service and the latest sailing that fits your onward transport." },
      { timeLabel: "FIRST WALK", title: "Follow the visitor map to the tree lanes", note: "Pick up the current island map. The Winter Sonata memory is the reason to come; paths, exhibitions and photo points remain real visitor spaces." },
      { timeLabel: "LUNCH + REST", title: "Choose an open island restaurant", note: "Meals are paid separately. Check prices and ingredients before ordering, then leave time for a relaxed walk back toward the ferry." },
      { timeLabel: "RETURN", title: "Ferry → mainland wharf → Gapyeong", note: "Leave a queue buffer and use your saved return route. If service is suspended, follow operator instructions; do not assume a land crossing." },
    ] },
    { id: "island-short", label: "Tree lanes and an earlier return", duration: "1½–2 hours on the island", fit: "For a shorter island visit after a late arrival or when you want less walking.", skip: "Only board if the ferry and onward return still work. Heavy rain or suspension is a reason to postpone, not to rush.", places: ["nami-island"], plan: [
      { timeLabel: "BEFORE BOARDING", title: "Confirm a feasible return first", note: "The shorter visit does not reduce the train and wharf transfers. Check the current ferry and your onward train." },
      { timeLabel: "KEEP", title: "One tree-lane walk and a rest", note: "Use the visitor map for a short route. Leave optional cycling and far-side wandering out; buy a drink or meal only if the return margin allows." },
      { timeLabel: "SKIP → REJOIN", title: "Skip the longer loop; rejoin at the ferry", note: "Return to the island wharf for your chosen sailing, then the mainland and Gapyeong. No fixed ferry time is promised in this guide." },
    ] },
  ],
};
const marketSource: EvidenceRecord = { id: "review-gwangjang", publisher: "Korea Tourism Organization", title: "Gwangjang Market visitor information", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=106345", sourceTier: "A", sourceType: "place-operations", supports: ["market context and visitor information, not a Vincenzo scene"], accessedAt: "2026-09-18", language: "en" };

export const BASIC_UPGRADE_LENSES = ["vincenzo", "winter-sonata"].map(slug => {
  const review = audit.reviews.find(item => item.slug === slug)!;
  const isSeoul = slug === "vincenzo";
  const travel = getBasicTravel(slug, "en")!;
  const options = OPTIONS[slug].map(option => ({ ...option, plan: option.plan.map((stop, i) => ({ ...stop, note: i === 0 ? `${stop.note} ${travel.outbound}` : i === option.plan.length - 1 ? `${stop.note} ${travel.return}` : stop.note })) }));
  const placeSlugs = [...new Set(options.flatMap(option => option.places))];
  const evidence = audit.sources.filter(source => review.sourceIds.includes(source.id)) as EvidenceRecord[];
  if (isSeoul) evidence.push(marketSource);
  const idsFor = (place: string) => place === "gwangjang-market" ? [marketSource.id] : review.sourceIds;
  const title = isSeoul ? "Vincenzo" : "Winter Sonata";
  const frame: LensFrame = {
    visitScope: "stop", checkedAt: audit.checkedAt, exactMediaOnly: true,
    slug, title: `${title} — ${isSeoul ? "The Plaza and the Working City" : "Give the Island Its Own Day"}`,
    originalTitle: isSeoul ? "빈센조" : "겨울연가", placeLabel: isSeoul ? "Central Seoul" : "Nami Island",
    editionLabel: "KOREA LENS · FREE SELF-GUIDED VISIT", proposition: review.hook,
    heroIntro: review.whyVisit, heroMediaId: isSeoul ? "sewoon-sangga" : "nami-island",
    secondaryMediaId: isSeoul ? "gwangjang-market" : undefined,
    fieldNoteTitle: isSeoul ? "A PLAZA FULL OF PEOPLE" : "A FIRST-LOVE LANDSCAPE", fieldNoteTags: "SCREEN MEMORY · YOUR OWN PACE",
    collageNoteTitle: options[0].label, collageNoteTags: "CLEAR START · CLEAR RETURN",
    mediaFlag: isSeoul ? "WIDER SEWOON COMPLEX · GEUMGA IS THE CHEONGGYE BUILDING" : "NAMI ISLAND · A REAL LANDSCAPE, NOT A DRAMA STILL",
    stampLabel: isSeoul ? "SEOUL" : "NAMI", stampRoute: "SCREEN TO PLACE",
    choiceTitle: "How much of the visit fits your day?", choiceHelp: "Choose the fuller local visit or a shorter return. Times are editorial allowances, not measured journeys from your hotel.",
    thesisTitle: "Why this place is worth your time", experienceTitle: "The screen connection, then your real visit",
    tripCutTitle: "From a clear start to a clear finish", tripCutIntro: review.journey,
    actionTitle: "Be a guest in the place behind the screen", actionHelp: review.limit,
    nextTitle: "Keep this visit with your other Korea memories", dek: review.whyVisit,
    lensThesis: [review.whyVisit, "This is a free self-guided visit. Tickets, meals and transport are separate. No matching paid edition is implied by a nearby location."],
    moments: [{ title: isSeoul ? "The plaza as a community" : "A landscape that carries first love", spoilerLabel: "Light context", context: review.hook, whyItStays: review.whyVisit, reality: review.limit }],
    choices: options.map((option, index) => ({ id: option.id, number: `0${index + 1}`, label: option.label, eyebrow: "CHOOSE YOUR PACE", feeling: option.fit, promise: option.skip, cue: "Local allowance; your journey to the area is extra.", signals: [option.duration], experienceIds: option.places, durationLabel: option.duration, choiceNote: option.skip, routeSummary: isSeoul ? option.places.length > 1 ? review.journey : "Euljiro 4-ga → Geumga exterior → Euljiro 4-ga" : review.journey, isPrimary: index === 0 })),
    experiences: placeSlugs.map(place => ({ id: place, placeSlug: place, connectionType: place === "gwangjang-market" ? "cultural-context" : "exact", evidenceIds: idsFor(place), badge: place === "gwangjang-market" ? "A local meal, not a filming claim" : "Official destination-level screen connection", contextLabel: isSeoul ? "SEOUL" : "NAMI", whyHere: place === "gwangjang-market" ? "End with a meal in a working market rather than chasing another distant filming pin." : review.whyVisit, screenContext: place === "gwangjang-market" ? "An editorial cultural pairing; not a Vincenzo scene." : review.filmingSpots[0].sceneNote, travelerDecision: place === "gwangjang-market" ? "Add this meal only with the plaza-and-market choice; skip it for the short visit." : isSeoul ? "Keep the public exterior as your anchor. Follow the selected plan above for the market or station return." : "Choose your island walking time above; both options require the ferry and a planned mainland return.", visitDecisions: [review.cost, review.planB], isOptional: false, imageSlug: place })),
    placeSeeds: placeSlugs.map(place => ({ slug: place, sourceIds: idsFor(place), override: { coordinateType: "approximate" as const, navigationQuery: place === "nami-island" ? "남이섬 매표소 가평" : undefined }, facts: place === "nami-island" ? [{ kind: "admission" as const, label: "Admission", value: review.cost, sourceId: "nami-operator", volatility: "high" as const }] : [] })),
    evidence, tripCuts: Object.fromEntries(options.map(option => [option.id, option.plan])),
    culturalActions: [{ title: "Follow the public visitor route", context: review.limit, action: "Respect signs and staff directions. A filming connection does not grant entry or priority over residents and other visitors." }],
    realityChecks: [{ label: "Screen connection", status: "Official sources linked; cultural additions labeled separately", state: "confirmed" }, { label: "Travel allowances", status: "Editorial planning allowances; live transport and queues vary", state: "editorial" }, { label: "Field visit", status: "Not inspected; no exact entrance or indoor passage promised", state: "not-confirmed" }],
    seo: { title: `${title}: A Practical Self-Guided Visit`, description: review.whyVisit, keywords: [title, ...placeSlugs] },
  };
  return makeLens(frame);
});
