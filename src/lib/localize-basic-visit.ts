import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from "@/i18n/config";
import type { KoreaLensRecord } from "@/data/korea-lens";
import type { Show, Spot } from "./types";
import translations from "@/data/l10n/basic-visits.json";
import { getLocalizedBasicCopy } from "@/data/basic-visit-copy";
import audit from "@/data/basic-guide-review.json";
import { getBasicTravel, isBasicVisit } from "@/data/basic-visit-travel";

export function getBasicReview(slug: string, locale: Locale) {
  const source = audit.reviews.find(item => item.slug === slug);
  if (!source || locale === "en" || !isBasicVisit(slug)) return source;
  const t = getLocalizedBasicCopy(slug, locale);
  return { ...source, hook: t.hook, whyVisit: t.why, limit: t.limit, time: t.time, journey: t.journey, cost: t.cost, planB: t.planB };
}

export function localizeBasicLens(lens: KoreaLensRecord, locale: Locale): KoreaLensRecord {
  if (locale === "en" || !isBasicVisit(lens.slug)) return lens;
  const { common: c } = translations[locale];
  const t = getLocalizedBasicCopy(lens.slug, locale);
  const p = lens.presentation;
  return {
    ...lens, title: t.title, dek: t.why, durationLabel: t.options[0][1], lensThesis: [t.why, c.free],
    presentation: {
      ...p, editionLabel: c.editionLabel, placeLabel: t.place, proposition: t.hook, heroIntro: t.why,
      heroAlt: t.mediaFlag, secondaryAlt: t.names[1], fieldNote: c.fieldNote, fieldNoteTitle: t.fieldTitle,
      fieldNoteTags: c.fieldNoteTags, collageNote: c.collageNote, collageNoteTitle: t.options[0][0], collageNoteTags: c.collageNoteTags,
      mediaFlag: t.mediaFlag, stampRoute: c.stampRoute, choiceEyebrow: c.choiceEyebrow, choiceTitle: t.choiceTitle ?? c.choiceTitle,
      choiceHelp: t.choiceHelp ?? c.choiceHelp, thesisTitle: c.thesisTitle, thesisCta: c.thesisCta,
      experienceTitle: c.experienceTitle, experienceHelp: c.experienceHelp, tripCutTitle: c.tripCutTitle, tripCutIntro: t.journey,
      actionTitle: c.actionTitle, actionHelp: t.limit, realityTitle: c.realityTitle, realityIntro: c.realityIntro, nextTitle: c.nextTitle,
      nextLinks: p.nextLinks.map((link, i) => ({ ...link, eyebrow: c.next[i * 2], label: c.next[i * 2 + 1] })),
    },
    moments: [{ title: t.moment, spoilerLabel: c.spoiler, context: t.hook, whyItStays: t.why, reality: t.limit }],
    choices: lens.choices.map((choice, i) => ({ ...choice, label: t.options[i][0], durationLabel: t.options[i][1],
      signals: [t.options[i][1]], feeling: t.options[i][2], promise: t.options[i][3], choiceNote: t.options[i][3],
      eyebrow: c.pace, cue: c.cue, routeSummary: i === 0 ? t.journey : t.shortJourney })),
    experiences: lens.experiences.map((experience, i) => ({ ...experience,
      badge: t.placeCopy?.[i]?.badge ?? (experience.placeSlug === "gwangjang-market" ? c.marketBadge : c.confirmed),
      contextLabel: t.place, whyHere: t.placeCopy?.[i]?.why ?? (experience.placeSlug === "gwangjang-market" ? c.marketWhy : t.why),
      screenContext: t.placeCopy?.[i]?.screen ?? (experience.placeSlug === "gwangjang-market" ? c.marketContext : t.screen),
      travelerDecision: t.placeCopy?.[i]?.decision ?? (experience.placeSlug === "gwangjang-market" ? c.marketDecision : t.decision),
      visitDecisions: [...(t.placeCopy?.[i]?.hours ? [t.placeCopy[i].hours] : []), t.cost, t.planB],
    })),
    places: lens.places.map((place, i) => ({ ...place, name: t.names[i], area: t.area,
      operationalFacts: place.operationalFacts.map(fact => ({ ...fact,
        label: fact.kind === "hours" ? ({ ko: "운영·휴무 확인", ja: "営業時間・休業確認", zh: "营业及休息日确认", "zh-hant": taiwanCopy("营业及休息日确认"), es: "Horario y cierre" })[locale] : c.admission,
        value: fact.kind === "hours" ? t.placeCopy?.[i]?.hours ?? fact.value : t.cost,
      })),
    })),
    tripCuts: Object.fromEntries(lens.choices.map((choice, i) => {
      const travel = getBasicTravel(lens.slug, locale, choice.id);
      const plan = t.plans[i].map(([timeLabel, title, note], stopIndex) => ({
        timeLabel,
        title,
        note: stopIndex === 0 && travel
          ? `${note} ${travel.outbound}`
          : stopIndex === t.plans[i].length - 1 && travel
            ? `${note} ${travel.return}`
            : note,
      }));
      return [choice.id, plan];
    })),
    culturalActions: [{ title: c.publicTitle, context: t.limit, action: c.publicAction }],
    realityChecks: lens.realityChecks.map((check, i) => ({ ...check, label: c.checks[i * 2], status: lens.slug === "moving" && i === 0 ? t.screen : c.checks[i * 2 + 1] })),
    seo: { ...lens.seo, title: t.title, description: t.why },
  };
}

export function localizeBasicShow(show: Show, locale: Locale): Show {
  if (locale === "en" || !isBasicVisit(show.slug)) return show;
  const { common: c } = translations[locale];
  const t = getLocalizedBasicCopy(show.slug, locale);
  return { ...show, whyVisit: t.why, filmingSpots: show.filmingSpots.map((spot, i) => ({ ...spot,
    sceneNote: t.placeCopy?.[i]?.screen ?? (spot.spotSlug === "gwangjang-market" ? c.marketContext : spot.spotSlug === "yongpyong-resort" ? t.limit : t.screen),
  })) };
}

export function localizeBasicSpot(spot: Spot, locale: Locale): Spot {
  const slug = spot.slug === "nami-island" ? "winter-sonata" : spot.slug === "sewoon-cheonggye" ? "vincenzo" : spot.slug === "sunshine-studio" ? "pachinko" : ["dongdaemun-market", "bulgwangcheon-stream"].includes(spot.slug) ? "moving" : undefined;
  if (!slug || locale === "en") return spot;
  const { common: c } = translations[locale];
  const t = getLocalizedBasicCopy(slug, locale);
  const index = spot.slug === "bulgwangcheon-stream" ? 1 : 0;
  const travel = getBasicTravel(slug, locale, index === 1 ? "stream-return" : undefined)!;
  return { ...spot, name: t.names[index], area: t.area, description: t.placeCopy?.[index]?.screen ?? t.why, howToGet: travel.outbound,
    hours: t.placeCopy?.[index]?.hours ?? (slug === "winter-sonata" ? c.hoursNami : c.hoursPlaza), admission: t.cost,
    tips: [travel.return, travel.allowance, t.planB, t.limit],
  };
}
