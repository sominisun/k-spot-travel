import { isScreenVisit, screenCopy } from "@/data/screen-visits";
import { makeScreenLens } from "@/data/korea-lens-screen-visits";
import { placeDisplayName } from "@/data/place-names";
import type { KoreaLensRecord } from "@/data/korea-lens";
import translationsJson from "@/data/l10n/korea-lenses.json";
import type { Locale } from "@/i18n/config";
import { localizeBasicLens } from "./localize-basic-visit";

type ChoiceCopy = Pick<KoreaLensRecord["choices"][number],
  "label" | "eyebrow" | "feeling" | "promise" | "cue" | "signals" | "durationLabel" | "choiceNote" | "routeSummary">;
type ExperienceCopy = Pick<KoreaLensRecord["experiences"][number],
  "badge" | "contextLabel" | "whyHere" | "screenContext" | "travelerDecision" | "visitDecisions">;
type PlaceCopy = {
  area: string;
  operationalFacts: { label: string; value: string }[];
};
type PresentationCopy = Omit<KoreaLensRecord["presentation"], "mediaFocus" | "stampLabel" | "nextLinks"> & {
  nextLinks: { eyebrow: string; label: string }[];
};
type LensTranslation = {
  title: string;
  dek: string;
  lensThesis: string[];
  moments: KoreaLensRecord["moments"];
  durationLabel: string;
  presentation: PresentationCopy;
  choices: Record<string, ChoiceCopy>;
  experiences: Record<string, ExperienceCopy>;
  places: Record<string, PlaceCopy>;
  tripCuts: KoreaLensRecord["tripCuts"];
  culturalActions: KoreaLensRecord["culturalActions"];
  realityChecks: Pick<KoreaLensRecord["realityChecks"][number], "label" | "status">[];
  seo: Pick<KoreaLensRecord["seo"], "title" | "description">;
};
type LensTranslations = Record<Exclude<Locale, "en">, Record<string, LensTranslation>>;

const translations = translationsJson as unknown as LensTranslations;

function mergeTranslation(lens: KoreaLensRecord, copy: LensTranslation): KoreaLensRecord {
  return {
    ...lens,
    title: copy.title,
    dek: copy.dek,
    lensThesis: copy.lensThesis,
    moments: copy.moments,
    durationLabel: copy.durationLabel,
    presentation: {
      ...lens.presentation,
      ...copy.presentation,
      nextLinks: lens.presentation.nextLinks.map((link, index) => ({
        ...link,
        eyebrow: copy.presentation.nextLinks[index]?.eyebrow ?? link.eyebrow,
        label: copy.presentation.nextLinks[index]?.label ?? link.label,
      })),
    },
    choices: lens.choices.map((choice) => ({ ...choice, ...copy.choices[choice.id] })),
    experiences: lens.experiences.map((experience) => ({ ...experience, ...copy.experiences[experience.id] })),
    places: lens.places.map((place) => {
      const placeCopy = copy.places[place.slug];
      if (!placeCopy) return place;
      return {
        ...place,
        area: placeCopy.area,
        operationalFacts: place.operationalFacts.map((fact, index) => ({
          ...fact,
          label: placeCopy.operationalFacts[index]?.label ?? fact.label,
          value: placeCopy.operationalFacts[index]?.value ?? fact.value,
        })),
      };
    }),
    tripCuts: copy.tripCuts,
    culturalActions: copy.culturalActions,
    realityChecks: lens.realityChecks.map((check, index) => ({
      ...check,
      label: copy.realityChecks[index]?.label ?? check.label,
      status: copy.realityChecks[index]?.status ?? check.status,
    })),
    seo: { ...lens.seo, ...copy.seo },
  };
}

export function localizeKoreaLens(lens: KoreaLensRecord, locale: Locale): KoreaLensRecord {
  const followUp = lens.slug === "kpop-demon-hunters" ? "bts-arirang" : lens.slug === "twenty-five-twenty-one" ? "perfect-crown" : lens.slug === "kingdom" ? "the-kings-warden" : undefined;
  if (locale === "en" && !followUp) return lens;
  if (isScreenVisit(lens.slug)) return makeScreenLens(lens.slug, locale);
  const copy = locale === "en" ? undefined : translations[locale][lens.slug];
  const localized = locale === "en" ? lens : localizeBasicLens(copy ? mergeTranslation(lens, copy) : lens, locale);
  const t = followUp && screenCopy(followUp, locale);
  const nextLinks = localized.presentation.nextLinks.map(link => t && link.destination === "shows"
    ? { eyebrow: t.hook, label: t.title, href: "/shows/" + followUp, destination: "related_show" }
    : link);
  return { ...localized, presentation: { ...localized.presentation, nextLinks }, places: localized.places.map((place) => ({
    ...place, name: placeDisplayName(place.slug, locale, place.name),
  })) };
}
