import catalog from "./screen-travel-expansion.json";
import { makeLens, type LensFrame } from "./korea-lens-expanded";
import type { EvidenceRecord, LensChoice, TripCutStop } from "./korea-lens";

type VisitOption = {
  id: string; label: string; place: string; duration: string; forWhom: string;
  skip: string; plan: TripCutStop[];
};
const PROPOSITIONS: Record<string, string> = {
  kingdom: "Step into the set streets. Or take the bamboo trail.",
  "hotel-del-luna": "Find the red-brick hotel facade. Stay for Mokpo’s real history.",
  "fight-for-my-way": "A hillside pause above Busan, before or after sunset.",
  "bon-appetit-your-majesty": "Find the garden behind the royal cooking contest.",
};
const OPTIONS: Record<string, VisitOption[]> = {
  kingdom: [
    { id: "mungyeong-set", label: "Mungyeong set streets", place: "mungyeongsaejae-open-set", duration: "2–3 hours on site", forWhom: "For a period-set visit on an inland Korea trip.", skip: "Skip this branch if your trip is based only in Busan or you cannot secure the final transfer.", plan: [
      { timeLabel: "BEFORE LEAVING", title: "Confirm filming-set visitor access", note: "Check for production closures and plan the return transfer before traveling to Mungyeong." },
      { timeLabel: "ON ARRIVAL", title: "Start at the visitor ticket area", note: "Ask which set streets are open. The map marks the venue, not a surveyed ticket-office door." },
      { timeLabel: "ON SITE", title: "Walk the open period-drama set streets", note: "Keep the visit within the accessible set; a full mountain-pass hike is a different plan." },
    ] },
    { id: "busan-forest", label: "Busan bamboo forest", place: "ahopsan-forest", duration: "1–2 hours on site", forWhom: "For Busan-based travelers who want landscape rather than a built film set.", skip: "Skip in severe weather or if an outlying transfer does not fit your day. This is not the next stop after Mungyeong.", plan: [
      { timeLabel: "BEFORE LEAVING", title: "Check forest admission and return bus", note: "Confirm current opening with Ahopsan, particularly Monday; official tourism articles are not consistent about weekly closure." },
      { timeLabel: "ON SITE", title: "Follow the signed forest trail", note: "Use the visitor trail for the bamboo landscape. No exact scene position or private shortcut is promised." },
      { timeLabel: "BEFORE CLOSING", title: "Return to your confirmed transport", note: "Leave enough margin for the last local connection rather than treating the closing time as a departure time." },
    ] },
  ],
  "hotel-del-luna": [
    { id: "facade-first", label: "The facade, then your own day", place: "mokpo-modern-history-museum-1", duration: "30–45 minutes on site", forWhom: "For a short screen-memory stop while already visiting Mokpo.", skip: "Do not make a long intercity journey expecting an operating Hotel del Luna or its interior sets.", plan: [
      { timeLabel: "BEFORE LEAVING", title: "Select Building 1", note: "Confirm opening even for an exterior visit; access to the grounds on closed days is not guaranteed." },
      { timeLabel: "ON SITE", title: "Find the red-brick facade", note: "View the building from the public visitor area without blocking the approach." },
      { timeLabel: "FINISH", title: "Return to your Mokpo plans", note: "This is a short stop, not a complete paid day itinerary." },
    ] },
    { id: "history-inside", label: "The facade and the real history", place: "mokpo-modern-history-museum-1", duration: "1–2 hours on site", forWhom: "For travelers who want to understand the place behind a familiar screen image.", skip: "Choose another opening day if the museum is closed; do not substitute an invented indoor filming experience.", plan: [
      { timeLabel: "START", title: "Read the exterior as a screen location", note: "The familiar facade is the connection to the drama." },
      { timeLabel: "INSIDE", title: "Visit the historical exhibition", note: "Follow the museum’s own account of Mokpo’s modern history. These rooms are not the fantasy hotel set." },
      { timeLabel: "FINISH", title: "Check your onward train or local plans", note: "The on-site allowance excludes the journey from your accommodation or station." },
    ] },
  ],
  "fight-for-my-way": [
    { id: "hocheon-daylight", label: "Hocheon in daylight", place: "hocheon-cultural-platform", duration: "45–60 minutes on site", forWhom: "For a legible approach, a brief public viewpoint visit and an easier return before dark.", skip: "If steep approaches are unsuitable, do not treat this as an accessible flat promenade; confirm transport and access first.", plan: [
      { timeLabel: "BEFORE LEAVING", title: "Plan the uphill transfer", note: "Use a current route to 호천문화플랫폼. Save your return stop as well." },
      { timeLabel: "ON SITE", title: "Stay at the public cultural platform", note: "Enjoy the hillside city setting without following filming lists into private homes." },
      { timeLabel: "FINISH", title: "Return before dusk", note: "Use the planned transport rather than exploring unverified residential shortcuts." },
    ] },
    { id: "hocheon-early-evening", label: "Hocheon before the lights come on", place: "hocheon-cultural-platform", duration: "About 1 hour on site", forWhom: "For the city-light mood, arriving while the approach is still visible.", skip: "Skip if rain, stairs or the return journey would make an evening visit uncomfortable. This is not an all-night rooftop bar booking.", plan: [
      { timeLabel: "BEFORE SUNSET", title: "Arrive with daylight left", note: "Check the return pickup point before settling at the viewpoint." },
      { timeLabel: "EARLY EVENING", title: "Pause at the public viewpoint", note: "Keep voices low as neighborhood homes light up. Leave private roofs and stairs alone." },
      { timeLabel: "FINISH", title: "Leave on your planned connection", note: "Sunset and transport times vary by date; no fixed departure time is implied." },
    ] },
  ],
  "bon-appetit-your-majesty": [
    { id: "paju-garden", label: "Paju cooking-contest garden", place: "byukchoji-gardens", duration: "1–2 hours on site", forWhom: "For the specific garden setting from the cooking competition, on a Paju outing.", skip: "Skip in heavy rain or when the return trip is impractical. A meal, costume rental and cooking demonstration are not included.", plan: [
      { timeLabel: "BEFORE LEAVING", title: "Confirm seasonal opening", note: "Check the garden’s hours and admission for your date and plan the return journey." },
      { timeLabel: "ON SITE", title: "Explore the garden setting", note: "Use public paths and signs; do not mistake the drama’s royal court for a working historical palace." },
      { timeLabel: "FINISH", title: "Leave time for the Paju transfer", note: "The on-site allowance does not include travel from Seoul. Hapcheon is a separate regional visit." },
    ] },
    { id: "hapcheon-production", label: "Hapcheon production park", place: "hapcheon-film-park", duration: "2–3 hours on site", forWhom: "For a broader look at production design when already traveling in southern Korea.", skip: "Skip if your aim is only the cooking-competition garden: that confirmed location is in Paju, not here.", plan: [
      { timeLabel: "BEFORE LEAVING", title: "Check park access and final transfer", note: "Confirm closure exceptions, admission and the return connection. Optional monorail tickets are separate." },
      { timeLabel: "ON SITE", title: "Explore the open production streets", note: "KTO identifies a production connection; a specific accessible scene is not confirmed here." },
      { timeLabel: "FINISH", title: "Return within your regional plan", note: "Do not append this park to a Paju garden walking route." },
    ] },
  ],
};

export const VALUE_KOREA_LENSES = catalog.works.map((work) => {
  const places = catalog.spots.filter((place) => work.spotSlugs.includes(place.slug));
  const sourceIds = new Set(places.flatMap((place) => place.sources));
  const options = OPTIONS[work.slug];
  const choices: LensChoice[] = options.map((option, index) => ({
    id: option.id, number: String(index + 1).padStart(2, "0"), label: option.label,
    eyebrow: "CHOOSE YOUR VISIT", feeling: option.forWhom, promise: option.skip,
    cue: "Estimated on-site visit time; return transport is extra.", signals: [option.duration],
    experienceIds: [option.place], durationLabel: option.duration, choiceNote: option.skip,
    routeSummary: `${places.find((place) => place.slug === option.place)!.area} · ${option.label}`,
    isPrimary: index === 0,
  }));
  const frame: LensFrame = {
    visitScope: "stop", checkedAt: catalog.checkedAt, exactMediaOnly: true, slug: work.slug,
    title: `${work.title} — Choose a Visit That Fits Your Trip`, originalTitle: work.koreanTitle,
    placeLabel: places.map((place) => place.area).join(" / "), editionLabel: "SCREEN TO PLACE · VISITOR GUIDE",
    proposition: PROPOSITIONS[work.slug], heroIntro: work.synopsis, heroMediaId: work.spotSlugs[0],
    fieldNoteTitle: work.title, fieldNoteTags: "A REAL PLACE · A CLEAR NEXT STEP",
    collageNoteTitle: options[0].label, collageNoteTags: "ON-SITE TIME · TRANSFERS EXTRA",
    mediaFlag: "OFFICIAL LOCATION EVIDENCE", stampLabel: places[0].area.toUpperCase(), stampRoute: "KOREA LENS",
    choiceTitle: "Which visit fits the trip you already have?",
    choiceHelp: "These are alternative visits, not stops to combine. Short stops remain short stops; we do not stretch them into a full-day product.",
    thesisTitle: "What is worth traveling for?", experienceTitle: "The place behind the screen",
    tripCutTitle: "Your visit, in order", tripCutIntro: "Choose an option, open the real destination, and keep the visit for later.",
    actionTitle: "Be a guest in the real place", actionHelp: "A screen connection does not replace the venue’s current visitor rules.",
    nextTitle: "Keep this visit with your other screen memories", dek: work.whyVisit,
    lensThesis: [work.whyVisit, "This free guide helps you decide whether a visit fits your trip. It is not a ticket, a guided tour or a claim that K-SPOT has inspected the entrance."],
    moments: [{ title: "From screen memory to a real visit", spoilerLabel: "Light context", context: work.synopsis, whyItStays: work.whyVisit, reality: "The source cards below distinguish the screen link from the conditions of a public visit." }],
    choices,
    experiences: places.map((place) => ({ id: place.slug, placeSlug: place.slug, connectionType: "exact", evidenceIds: place.sources,
      badge: "Official venue-level screen connection", contextLabel: place.area.toUpperCase(), whyHere: place.description,
      screenContext: work.slug === "hotel-del-luna" ? "The screen connection is the exterior of Building 1, not the hotel interior." : work.slug === "bon-appetit-your-majesty" && place.slug === "hapcheon-film-park" ? "KTO names the production; the accessible scene position is not confirmed." : "Official tourism sources identify this venue or neighborhood. Individual doors and camera positions are not surveyed.",
      travelerDecision: place.howToGet, visitDecisions: place.tips, isOptional: false, imageSlug: place.slug })),
    placeSeeds: places.map((place) => ({ slug: place.slug, sourceIds: place.sources, override: { coordinateType: "approximate" }, facts: [
      { kind: "hours", label: "Visitor hours", value: place.hours, sourceId: place.sources[place.sources.length - 1], volatility: "high" },
      { kind: "admission", label: "Admission", value: place.admission, sourceId: place.sources[place.sources.length - 1], volatility: "high" },
    ] })),
    evidence: catalog.sources.filter((source) => sourceIds.has(source.id)) as EvidenceRecord[],
    tripCuts: Object.fromEntries(options.map((option) => [option.id, option.plan])),
    culturalActions: [{ title: "Use the visitor route", context: "Filming can happen in working places and inhabited neighborhoods.", action: "Follow current signs and staff guidance. A pin is not permission to enter a private space." }],
    realityChecks: [
      { label: "Screen connection", status: "Official tourism source linked for each place; scope described on the card", state: "confirmed" },
      { label: "Travel time", status: "On-site visit times are editorial estimates and exclude return travel from your accommodation. Check transport for your origin and date.", state: "editorial" },
      { label: "Entrance and field visit", status: "Not inspected. Tourism-map venue pins are approximate, not door coordinates.", state: "not-confirmed" },
      { label: "Licensed photographs", status: "Only credited photographs are shown. A field-note card means a usable photo is not yet secured.", state: "editorial" },
    ],
    seo: { title: `${work.title}: Places, Access and Visit Choices`, description: work.whyVisit, keywords: [work.title, work.koreanTitle, ...places.map((place) => place.name)] },
  };
  const lens = makeLens(frame);
  for (const place of lens.places) {
    if (["mungyeongsaejae-open-set", "byukchoji-gardens"].includes(place.slug)) {
      for (const fact of place.operationalFacts) {
        if (fact.kind === "hours") fact.checkedAt = "2026-09-20";
      }
    }
  }
  return lens;
});
