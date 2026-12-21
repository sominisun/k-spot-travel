import assert from "node:assert/strict";
import { KOREA_LENSES, type KoreaLensRecord } from "../src/data/korea-lens";
import { localizeKoreaLens } from "../src/lib/localize-korea-lens";
import { lShow, lSpot } from "../src/lib/localize";
import { allShows, allSpots } from "../src/lib/data";
import reviewedCorrectionsJson from "../src/data/l10n/reviewed-corrections.json";
import type { Locale } from "../src/i18n/config";

const LOCALES: Locale[] = ["en", "ko", "ja", "zh", "es"];
const CURATED = new Set(["vincenzo", "winter-sonata", "moving", "pachinko"]);

function numberTokens(value: string) {
  return value.match(/\d+(?:[.,]\d+)*/g)?.map((token) => token.replaceAll(",", ".")).sort() ?? [];
}

function wordNumberTokens(value: string) {
  const tokens: string[] = [];
  if (/Twenty-Five Twenty-One/i.test(value)) tokens.push("25", "21");
  const words: [RegExp, string][] = [
    [/\b(?:an?|one|first)\b/gi, "1"],
    [/\b(?:two|second)\b/gi, "2"],
    [/\b(?:three|third)\b/gi, "3"],
    [/\b(?:four|fourth)\b/gi, "4"],
    [/\b(?:five|fifth)\b/gi, "5"],
  ];
  words.forEach(([pattern, token]) => { if (pattern.test(value)) tokens.push(token); });
  return tokens;
}

function prosePairs(source: KoreaLensRecord, localized: KoreaLensRecord): [string, string, string][] {
  const pairs: [string, string, string][] = [];
  const add = (path: string, a: string, b: string) => pairs.push([path, a, b]);
  add("dek", source.dek, localized.dek);
  source.lensThesis.forEach((value, index) => add(`lensThesis.${index}`, value, localized.lensThesis[index]));
  source.moments.forEach((value, index) => {
    add(`moments.${index}.context`, value.context, localized.moments[index].context);
    add(`moments.${index}.whyItStays`, value.whyItStays, localized.moments[index].whyItStays);
    add(`moments.${index}.reality`, value.reality, localized.moments[index].reality);
  });
  source.choices.forEach((choice, index) => {
    const translated = localized.choices[index];
    add(`choices.${choice.id}.feeling`, choice.feeling, translated.feeling);
    add(`choices.${choice.id}.promise`, choice.promise, translated.promise);
    add(`choices.${choice.id}.choiceNote`, choice.choiceNote, translated.choiceNote);
  });
  source.experiences.forEach((experience, index) => {
    const translated = localized.experiences[index];
    add(`experiences.${experience.id}.whyHere`, experience.whyHere, translated.whyHere);
    add(`experiences.${experience.id}.screenContext`, experience.screenContext, translated.screenContext);
    add(`experiences.${experience.id}.travelerDecision`, experience.travelerDecision, translated.travelerDecision);
    experience.visitDecisions.forEach((value, decisionIndex) => add(`experiences.${experience.id}.visitDecisions.${decisionIndex}`, value, translated.visitDecisions[decisionIndex]));
  });
  Object.entries(source.tripCuts).forEach(([choiceId, stops]) => stops.forEach((stop, index) => {
    add(`tripCuts.${choiceId}.${index}.title`, stop.title, localized.tripCuts[choiceId][index].title);
    add(`tripCuts.${choiceId}.${index}.note`, stop.note, localized.tripCuts[choiceId][index].note);
  }));
  source.realityChecks.forEach((check, index) => add(`realityChecks.${index}.status`, check.status, localized.realityChecks[index].status));
  return pairs;
}

for (const lens of KOREA_LENSES) {
  for (const locale of LOCALES) {
    const localized = localizeKoreaLens(lens, locale);
    assert.equal(localized.slug, lens.slug, `${locale}/${lens.slug}: slug changed`);
    assert.equal(localized.workSlug, lens.workSlug, `${locale}/${lens.slug}: work slug changed`);
    assert.deepEqual(localized.choices.map(({ id, experienceIds }) => ({ id, experienceIds })), lens.choices.map(({ id, experienceIds }) => ({ id, experienceIds })), `${locale}/${lens.slug}: choice identity changed`);
    assert.deepEqual(localized.experiences.map(({ id, placeSlug, evidenceIds }) => ({ id, placeSlug, evidenceIds })), lens.experiences.map(({ id, placeSlug, evidenceIds }) => ({ id, placeSlug, evidenceIds })), `${locale}/${lens.slug}: experience identity changed`);
    assert.deepEqual(localized.places.map(({ slug, officialAddress, navigationQuery, lat, lng }) => ({ slug, officialAddress, navigationQuery, lat, lng })), lens.places.map(({ slug, officialAddress, navigationQuery, lat, lng }) => ({ slug, officialAddress, navigationQuery, lat, lng })), `${locale}/${lens.slug}: place identity changed`);
    assert.deepEqual(localized.evidence, lens.evidence, `${locale}/${lens.slug}: evidence changed`);
    assert.deepEqual(localized.sources, lens.sources, `${locale}/${lens.slug}: source ids changed`);

    if (locale === "en") continue;
    for (const [path, source, translated] of prosePairs(lens, localized)) {
      assert.ok(translated?.trim(), `${locale}/${lens.slug}/${path}: empty translation`);
      if (!CURATED.has(lens.slug)) {
        const sourceNumbers = numberTokens(source);
        const translatedNumbers = numberTokens(translated);
        if (sourceNumbers.length) {
          const writtenWithoutDigits = translatedNumbers.length === 0 && (
            /\b(?:season|episode)\s+\d+/i.test(source)
            || /\b24\s*hours?\b/i.test(source)
          );
          if (!writtenWithoutDigits) {
            const allowed = new Set([...sourceNumbers, ...wordNumberTokens(source)]);
            assert.ok(sourceNumbers.every((token) => translatedNumbers.includes(token)), `${locale}/${lens.slug}/${path}: numeric fact removed`);
            assert.ok(translatedNumbers.every((token) => allowed.has(token)), `${locale}/${lens.slug}/${path}: numeric fact introduced`);
          }
        } else if (translatedNumbers.length) {
          const allowed = new Set(wordNumberTokens(source));
          assert.ok(translatedNumbers.every((token) => allowed.has(token)), `${locale}/${lens.slug}/${path}: numeric fact introduced`);
        }
      }
      const englishWords = source.match(/[A-Za-z]{3,}/g)?.length ?? 0;
      if (!CURATED.has(lens.slug) && englishWords >= 5) {
        assert.notEqual(translated, source, `${locale}/${lens.slug}/${path}: English fallback remains`);
      }
    }
  }
}

const reviewedCorrections = reviewedCorrectionsJson as unknown as Record<Exclude<Locale, "en">, {
  spots: Record<string, { description: string; howToGet: string; hours?: string; admission?: string; tips: string[]; area: string }>;
  shows: Record<string, { synopsis: string; whyVisit: string; scenes: Record<string, string> }>;
}>;

for (const locale of LOCALES.filter((value): value is Exclude<Locale, "en"> => value !== "en")) {
  for (const [slug, correction] of Object.entries(reviewedCorrections[locale].spots)) {
    const source = allSpots.find((spot) => spot.slug === slug);
    assert.ok(source, `${locale}/${slug}: reviewed source spot missing`);
    const localized = lSpot(source, locale);
    assert.equal(localized.description, correction.description, `${locale}/${slug}: reviewed description was overwritten`);
    assert.equal(localized.howToGet, correction.howToGet, `${locale}/${slug}: reviewed access was overwritten`);
    assert.deepEqual(localized.tips, correction.tips, `${locale}/${slug}: reviewed tips were overwritten`);
  }
  for (const [slug, correction] of Object.entries(reviewedCorrections[locale].shows)) {
    const source = allShows.find((show) => show.slug === slug);
    assert.ok(source, `${locale}/${slug}: reviewed source show missing`);
    const localized = lShow(source, locale);
    assert.equal(localized.whyVisit, correction.whyVisit, `${locale}/${slug}: reviewed visit reason was overwritten`);
    localized.filmingSpots.forEach((spot) => assert.equal(spot.sceneNote, correction.scenes[spot.spotSlug], `${locale}/${slug}/${spot.spotSlug}: reviewed scene note was overwritten`));
  }
}

console.log(`Korea Lens localization contract passed: ${KOREA_LENSES.length} lenses × ${LOCALES.length} locales + reviewed fact corrections`);
