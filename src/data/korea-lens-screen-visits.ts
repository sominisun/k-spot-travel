import type { Locale } from "@/i18n/config";
import { makeLens } from "./korea-lens-expanded";
import { checkedAt, screenConfig, screenCopy, screenEvidenceIds, screenExtra, screenOptions, screenSpot, screenStops, type ScreenVisit } from "./screen-visits";
import translations from "./l10n/basic-visits.json";

const english = {
  editionLabel: "KOREA LENS · FREE SELF-GUIDED VISIT", fieldNoteTags: "SCREEN MEMORY · YOUR OWN PACE",
  collageNoteTags: "START · RETURN", stampRoute: "SCREEN TO PLACE", choiceTitle: "How much time do you have?",
  choiceHelp: "Choose a longer or shorter visit. Times are local estimates, excluding travel to and from the area.",
  thesisTitle: "A detail to look for", experienceTitle: "From the screen to the street",
  tripCutTitle: "Getting there and back", actionTitle: "Be a guest here", nextTitle: "Take the story further",
  free: "This self-guided plan is free. Admission, food and transport are separate.",
  spoiler: "Light context", pace: "Choose a visit", cue: "Time on site · travel extra",
  publicTitle: "Stay on the public route", publicAction: "Follow local signs and respect the people who live and work here.",
  checks: ["Screen connection", "Location evidence linked separately from suggested stops", "Timing", "Planning estimates, subject to traffic and waiting", "Field visit", "Not inspected · pins are approximate"],
  next: ["COMPARE YOUR MOOD", "Find My Korea Lens", "KEEP EXPLORING", "See all Korea Lens stories"],
};

export function makeScreenLens(slug: ScreenVisit, locale: Locale) {
  const bts = slug === "bts-arirang";
  const cfg = screenConfig[slug];
  const t = screenCopy(slug, locale);
  const c = locale === "en" ? english : translations[locale].common;
  const x = screenExtra(slug, locale);
  const stops = screenStops(slug);
  const story = slug === "the-kings-warden";
  const otherSlug = screenOptions(slug).bridge ?? (bts ? "perfect-crown" : "bts-arirang");
  const other = screenCopy(otherSlug, locale);
  const options = [
    { label: t.full, time: t.time, promise: x.fullPromise ?? t.whyExtra, note: t.rain },
    { label: t.short, time: t.shortTime, promise: t.focus, note: t.rainShort },
    { label: x.night!, time: x.timeNight!, promise: x.nightPromise!, note: x.nightNote! },
  ];
  const spots = cfg.places.map((_, i) => screenSpot(slug, i, locale));
  const evidence = [...cfg.evidence];
  const ids = screenEvidenceIds(slug);
  const focus = bts ? "50% 47%" : "50% 50%";
  const lens = makeLens({
    slug, title: t.title, originalTitle: screenCopy(slug, "ko").title, visitScope: "stop", checkedAt, exactMediaOnly: true,
    placeLabel: t.area, editionLabel: c.editionLabel, proposition: t.hook, heroIntro: t.intro,
    heroMediaId: cfg.places[0], secondaryMediaId: cfg.places[1], mediaFocus: { hero: focus, experiences: { [cfg.places[0]]: focus } },
    fieldNoteTitle: t.name, fieldNoteTags: c.fieldNoteTags, collageNoteTitle: t.full, collageNoteTags: c.collageNoteTags,
    mediaFlag: t.flag, stampLabel: cfg.stamp, stampRoute: c.stampRoute, choiceTitle: c.choiceTitle,
    choiceHelp: x.choiceHelp ?? c.choiceHelp, thesisTitle: c.thesisTitle, experienceTitle: c.experienceTitle, tripCutTitle: c.tripCutTitle,
    tripCutIntro: t.station, actionTitle: c.actionTitle, actionHelp: t.limit, nextTitle: c.nextTitle, dek: t.intro,
    lensThesis: [t.culture, c.free],
    moments: [{ title: t.name, spoilerLabel: c.spoiler, context: t.claim, whyItStays: t.intro, reality: t.hours }],
    choices: cfg.choices.map((id, i) => ({
      id, number: "0" + (i + 1), label: options[i].label, eyebrow: c.pace,
      feeling: options[i].time, promise: options[i].promise, cue: c.cue,
      signals: [options[i].label], durationLabel: options[i].time, choiceNote: options[i].note,
      experienceIds: cfg.places.slice(0, stops[i]), routeSummary: t.journeys[i], isPrimary: !i,
    })),
    experiences: spots.map((spot, i) => ({
      id: spot.slug, placeSlug: spot.slug, connectionType: story ? "cultural-context" : i ? "editorial-pairing" : "exact",
      evidenceIds: ids[i], badge: spot.name, contextLabel: t.area, whyHere: i === 2 ? x.whyThird! : i ? t.whyExtra : t.culture,
      screenContext: i === 2 ? x.thirdContext! : i ? t.extraContext : t.claim, travelerDecision: i === 2 ? x.thirdHours! : i ? t.extraHours : t.hours,
      visitDecisions: i === 2 ? [x.thirdFee!, x.thirdAccess!] : i ? [...(x.extraFee ? [x.extraFee] : []), t.access, t.rain] : [t.fee, t.limit, t.outbound], isOptional: false, imageSlug: spot.slug,
    })),
    placeSeeds: spots.map((spot, i) => ({
      slug: spot.slug, sourceIds: ids[i], visitability: !bts && !i ? "dynamic" : "public",
      override: { name: spot.name, area: spot.area, coordinateType: "approximate", navigationQuery: spot.mapQuery },
    })),
    evidence,
    tripCuts: Object.fromEntries(cfg.choices.map((id, i) => [id, [
      { title: t.station, note: t.outbound },
      { title: t.name, note: i === 1 ? t.focus : t.hours },
      ...(stops[i] > 1 ? [{ title: t.extra, note: t.access }] : []),
      ...(stops[i] > 2 ? [{ title: x.third!, note: x.thirdAccess! }] : []),
      ...(i === 2 ? [{ title: x.nightStop!, note: x.nightStay! }] : []),
      { title: t.station, note: t.return },
    ].map((step, order) => ({ timeLabel: "0" + (order + 1), ...step }))])),
    culturalActions: [{ title: c.publicTitle, context: t.limit, action: c.publicAction }],
    realityChecks: [
      { label: c.checks[0], status: t.claim, state: "confirmed" },
      { label: c.checks[2], status: c.checks[3], state: "editorial" },
      { label: c.checks[4], status: c.checks[5], state: "not-confirmed" },
    ],
    seo: { title: t.title, description: locale === "en" ? `${t.title} in ${t.area}: ${t.intro}` : t.intro, keywords: [t.title, t.name, t.extra, t.area] },
  });
  if (locale !== "en") {
    const ui = translations[locale].common;
    Object.assign(lens.presentation, { fieldNote: ui.fieldNote, collageNote: ui.collageNote, choiceEyebrow: ui.choiceEyebrow,
      thesisCta: ui.thesisCta, experienceHelp: ui.experienceHelp, realityTitle: ui.realityTitle, realityIntro: ui.realityIntro });
  }
  lens.presentation.heroAlt = t.flag;
  lens.presentation.secondaryAlt = t.extra;
  lens.presentation.nextLinks = [
    { eyebrow: c.next[0], label: c.next[1], href: "/planner", destination: "planner" },
    { eyebrow: t.bridge, label: other.title, href: "/shows/" + otherSlug, destination: "related_show" },
    { eyebrow: t.related, label: t.relatedTitle, href: "/shows/" + cfg.related, destination: "related_show" },
    { eyebrow: c.next[2], label: c.next[3], href: "/shows", destination: "shows" },
  ];
  return lens;
}
