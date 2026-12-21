import { readFile, writeFile } from "node:fs/promises";
import { KOREA_LENSES, type KoreaLensRecord } from "../src/data/korea-lens";
import { reviewedShow, reviewedSpot } from "../src/data/basic-guide-reviewed";
import { allShows, allSpots } from "../src/lib/data";

const OUTPUT = new URL("../src/data/l10n/korea-lenses.json", import.meta.url);
const REVIEWED_OUTPUT = new URL("../src/data/l10n/reviewed-corrections.json", import.meta.url);
const TARGETS = { ko: "ko", ja: "ja", zh: "zh-Hans", es: "es" } as const;
const CURATED = new Set(["vincenzo", "winter-sonata", "moving", "pachinko"]);

type TargetLocale = keyof typeof TARGETS;
type Pending = { key: string; value: string };
type BingSession = { ig: string; key: string; token: string; cookie: string };
const USER_AGENT = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";

async function getBingSession(): Promise<BingSession> {
  const response = await fetch("https://www.bing.com/translator?from=en&to=ko", {
    headers: { "User-Agent": USER_AGENT },
  });
  if (!response.ok) throw new Error(`Bing translator session HTTP ${response.status}`);
  const html = await response.text();
  const ig = html.match(/IG:"([A-Z0-9]+)"/)?.[1];
  const abuse = html.match(/params_AbusePreventionHelper = \[(\d+),"([^"]+)"/);
  if (!ig || !abuse) throw new Error("Bing translator session fields not found");
  const cookie = response.headers.getSetCookie().map((value) => value.split(";", 1)[0]).join("; ");
  return { ig, key: abuse[1], token: abuse[2], cookie };
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function decodeHtml(value: string) {
  return value
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&gt;", ">")
    .replaceAll("&lt;", "<")
    .replaceAll("&amp;", "&");
}

function copyForTranslation(lens: KoreaLensRecord) {
  const p = lens.presentation;
  return {
    title: lens.title,
    dek: lens.dek,
    lensThesis: lens.lensThesis,
    moments: lens.moments,
    durationLabel: lens.durationLabel,
    presentation: {
      editionLabel: p.editionLabel,
      placeLabel: p.placeLabel,
      proposition: p.proposition,
      heroIntro: p.heroIntro,
      heroAlt: p.heroAlt,
      secondaryAlt: p.secondaryAlt,
      fieldNote: p.fieldNote,
      fieldNoteTitle: p.fieldNoteTitle,
      fieldNoteTags: p.fieldNoteTags,
      collageNote: p.collageNote,
      collageNoteTitle: p.collageNoteTitle,
      collageNoteTags: p.collageNoteTags,
      mediaFlag: p.mediaFlag,
      stampRoute: p.stampRoute,
      choiceEyebrow: p.choiceEyebrow,
      choiceTitle: p.choiceTitle,
      choiceHelp: p.choiceHelp,
      thesisTitle: p.thesisTitle,
      thesisCta: p.thesisCta,
      experienceTitle: p.experienceTitle,
      experienceHelp: p.experienceHelp,
      tripCutTitle: p.tripCutTitle,
      tripCutIntro: p.tripCutIntro,
      actionTitle: p.actionTitle,
      actionHelp: p.actionHelp,
      realityTitle: p.realityTitle,
      realityIntro: p.realityIntro,
      nextTitle: p.nextTitle,
      nextLinks: p.nextLinks.map(({ eyebrow, label }) => ({ eyebrow, label })),
    },
    choices: Object.fromEntries(lens.choices.map((choice) => [choice.id, {
      label: choice.label,
      eyebrow: choice.eyebrow,
      feeling: choice.feeling,
      promise: choice.promise,
      cue: choice.cue,
      signals: choice.signals,
      durationLabel: choice.durationLabel,
      choiceNote: choice.choiceNote,
      routeSummary: choice.routeSummary,
    }])),
    experiences: Object.fromEntries(lens.experiences.map((experience) => [experience.id, {
      badge: experience.badge,
      contextLabel: experience.contextLabel,
      whyHere: experience.whyHere,
      screenContext: experience.screenContext,
      travelerDecision: experience.travelerDecision,
      visitDecisions: experience.visitDecisions,
    }])),
    places: Object.fromEntries(lens.places.map((place) => [place.slug, {
      area: place.area,
      operationalFacts: place.operationalFacts.map((fact) => ({ label: fact.label, value: fact.value })),
    }])),
    tripCuts: lens.tripCuts,
    culturalActions: lens.culturalActions,
    realityChecks: lens.realityChecks.map(({ label, status }) => ({ label, status })),
    seo: {
      title: lens.seo.title,
      description: lens.seo.description,
    },
  };
}

function collectStrings(value: unknown, path = "", found: Pending[] = []): Pending[] {
  if (typeof value === "string") found.push({ key: path, value });
  else if (Array.isArray(value)) value.forEach((item, index) => collectStrings(item, `${path}/${index}`, found));
  else if (value && typeof value === "object") Object.entries(value).forEach(([key, item]) => collectStrings(item, `${path}/${key}`, found));
  return found;
}

function setAtPath(root: unknown, path: string, value: string) {
  const parts = path.split("/").filter(Boolean);
  let cursor = root as Record<string, unknown>;
  parts.forEach((part, index) => {
    if (index === parts.length - 1) cursor[part] = value;
    else cursor = cursor[part] as Record<string, unknown>;
  });
}

function restoreProductTerms(source: string, translated: string, locale: TargetLocale) {
  let value = translated;
  if (/Korea Lens/i.test(source)) {
    const patterns: Record<TargetLocale, RegExp[]> = {
      ko: [/코리아\s*렌즈/gi, /한국\s*렌즈/gi, /한국\s*Lens/gi],
      ja: [/コリア\s*レンズ/gi, /韓国\s*レンズ/gi],
      zh: [/韩国\s*镜头/g, /韩国\s*Lens/gi],
      es: [/lente\s+(?:de\s+)?Corea/gi, /Corea\s+Lens/gi],
    };
    patterns[locale].forEach((pattern) => { value = value.replace(pattern, "Korea Lens"); });
  }
  if (/\bLens\b/i.test(source)) {
    const patterns: Record<TargetLocale, RegExp> = {
      ko: /렌즈/g,
      ja: /レンズ/g,
      zh: /镜头/g,
      es: /\blentes?\b/gi,
    };
    value = value.replace(patterns[locale], "Lens");
  }
  return value;
}

function normalizeTranslation(source: unknown, translated: unknown, locale: TargetLocale): unknown {
  if (typeof source === "string" && typeof translated === "string") return restoreProductTerms(source, translated, locale);
  if (Array.isArray(source) && Array.isArray(translated)) return translated.map((item, index) => normalizeTranslation(source[index], item, locale));
  if (source && translated && typeof source === "object" && typeof translated === "object") {
    return Object.fromEntries(Object.entries(translated).map(([key, value]) => [key, normalizeTranslation((source as Record<string, unknown>)[key], value, locale)]));
  }
  return translated;
}

async function translateBatch(items: Pending[], target: string, session: BingSession): Promise<string[]> {
  const body = items.map((item, index) => `<span id="k${index}">${escapeHtml(item.value)}</span>`).join("");
  const params = new URLSearchParams({
    fromLang: "en",
    to: target,
    text: body,
    token: session.token,
    key: session.key,
  });
  let lastError: unknown;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      const response = await fetch(`https://www.bing.com/ttranslatev3?isVertical=1&IG=${session.ig}&IID=translator.5025.1`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=utf-8",
          "Cookie": session.cookie,
          "Referer": "https://www.bing.com/translator?from=en",
          "User-Agent": USER_AGENT,
        },
        body: params,
      });
      if (!response.ok) throw new Error(`translation HTTP ${response.status}`);
      const json = await response.json() as { ShowCaptcha?: boolean } | { translations?: { text?: string }[] }[];
      if (!Array.isArray(json)) throw new Error(json.ShowCaptcha ? "Bing translation captcha" : "Bing translation response mismatch");
      const translated = json[0]?.translations?.[0]?.text ?? "";
      const values = [...translated.matchAll(/<span id="k(\d+)">([\s\S]*?)<\/span>/g)]
        .sort((a, b) => Number(a[1]) - Number(b[1]))
        .map((match) => decodeHtml(match[2]));
      if (values.length !== items.length) throw new Error(`translation split mismatch: ${values.length}/${items.length}`);
      return values;
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  throw lastError;
}

function makeBatches(items: Pending[], maxChars = 800): Pending[][] {
  const batches: Pending[][] = [];
  let current: Pending[] = [];
  let size = 0;
  for (const item of items) {
    const itemSize = item.value.length + 40;
    if (current.length && size + itemSize > maxChars) {
      batches.push(current);
      current = [];
      size = 0;
    }
    current.push(item);
    size += itemSize;
  }
  if (current.length) batches.push(current);
  return batches;
}

async function translateCopy<T>(source: T, locale: TargetLocale, session: BingSession): Promise<T> {
  const translated = structuredClone(source);
  const items = collectStrings(source);
  const batches = makeBatches(items);
  let complete = 0;
  for (let start = 0; start < batches.length; start += 4) {
    const group = batches.slice(start, start + 4);
    const valuesByBatch = await Promise.all(group.map((batch) => translateBatch(batch, TARGETS[locale], session)));
    group.forEach((batch, groupIndex) => {
      batch.forEach((item, itemIndex) => setAtPath(translated, item.key, valuesByBatch[groupIndex][itemIndex]));
      complete += 1;
      process.stdout.write(`${locale} ${complete}/${batches.length}\r`);
    });
  }
  process.stdout.write(`${locale} ${batches.length}/${batches.length}\n`);
  return translated;
}

const REVIEWED_SPOTS = [
  "sewoon-sangga",
  "common-ground-seoul",
  "hahoe-village",
  "taejongdae",
  "yongnidan-gil",
  "paradise-city-incheon",
];
const REVIEWED_SHOWS = ["extraordinary-attorney-woo", "king-the-land", "singles-inferno", "crash-landing-on-you"];

function reviewedCopy() {
  return {
    spots: Object.fromEntries(REVIEWED_SPOTS.map((slug) => {
      const source = allSpots.find((spot) => spot.slug === slug);
      if (!source) throw new Error(`Missing reviewed spot: ${slug}`);
      const spot = reviewedSpot(source);
      return [slug, {
        description: spot.description,
        howToGet: spot.howToGet,
        hours: spot.hours,
        admission: spot.admission,
        tips: spot.tips,
        area: spot.area,
      }];
    })),
    shows: Object.fromEntries(REVIEWED_SHOWS.map((slug) => {
      const source = allShows.find((show) => show.slug === slug);
      if (!source) throw new Error(`Missing reviewed show: ${slug}`);
      const show = reviewedShow(source);
      return [slug, {
        synopsis: show.synopsis,
        whyVisit: show.whyVisit,
        scenes: Object.fromEntries(show.filmingSpots.map((spot) => [spot.spotSlug, spot.sceneNote])),
      }];
    })),
  };
}

async function main() {
  const session = await getBingSession();
  const lenses = KOREA_LENSES.filter((lens) => !CURATED.has(lens.slug));
  const output: Record<TargetLocale, Record<string, unknown>> = await readFile(OUTPUT, "utf8")
    .then((text) => JSON.parse(text))
    .catch(() => ({ ko: {}, ja: {}, zh: {}, es: {} }));

  for (const locale of Object.keys(TARGETS) as TargetLocale[]) {
    for (const lens of lenses) {
      if (output[locale][lens.slug]) {
        output[locale][lens.slug] = normalizeTranslation(copyForTranslation(lens), output[locale][lens.slug], locale);
        continue;
      }
      output[locale][lens.slug] = await translateCopy(copyForTranslation(lens), locale, session);
      output[locale][lens.slug] = normalizeTranslation(copyForTranslation(lens), output[locale][lens.slug], locale);
      await writeFile(OUTPUT, `${JSON.stringify(output, null, 2)}\n`, "utf8");
    }
  }

  await writeFile(OUTPUT, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  const reviewed: Record<TargetLocale, unknown> = { ko: {}, ja: {}, zh: {}, es: {} };
  for (const locale of Object.keys(TARGETS) as TargetLocale[]) {
    reviewed[locale] = await translateCopy(reviewedCopy(), locale, session);
  }
  await writeFile(REVIEWED_OUTPUT, `${JSON.stringify(reviewed, null, 2)}\n`, "utf8");
  console.log(`wrote ${OUTPUT.pathname}`);
  console.log(`wrote ${REVIEWED_OUTPUT.pathname}`);
}

void main();
