import { taiwanCopy } from "@/i18n/traditional";
import { pageMetadata } from "@/lib/page-metadata";
import { lensVisitHref } from "@/lib/lens-links";
import { KOREA_LENS_PROFILES } from "@/data/korea-lens-profiles";
import { localizeKoreaLens } from "@/lib/localize-korea-lens";
import type { Metadata } from "next";
import { localeParams, resolveLocale } from "@/lib/page-utils";
import { allRestaurants, allRoutes, allSpots, getShow, showsAtSpot } from "@/lib/data";
import { lRoute, lShow, lSpot } from "@/lib/localize";
import { SectionHeading } from "@/components/ui";
import { SavedClient, type SavedItem } from "./SavedClient";
import { KOREA_LENSES } from "@/data/korea-lens";
import type { Locale } from "@/i18n/config";

export function generateStaticParams() {
  return localeParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, `/saved`, { title: dict.saved.title, robots: { index: false, follow: true } });
}

const lSpotWith = (locale: Parameters<typeof lSpot>[1]) => (s: Parameters<typeof lSpot>[0]) =>
  lSpot(s, locale);

const SAVED_LENS_COPY: Record<Locale, { kicker: string; choice: string; visit: string }> = {
  en: { kicker: "MY FIELD FILE · SAVED ON THIS DEVICE", choice: "Choice", visit: "Saved Korea Lens visit" },
  ko: { kicker: "나의 여행 파일 · 이 기기에 저장됨", choice: "선택", visit: "저장한 Korea Lens 방문" },
  ja: { kicker: "旅のファイル · この端末に保存", choice: "選択", visit: "保存した Korea Lens の訪問" },
  zh: { kicker: "我的旅行档案 · 已保存到此设备", choice: "选择", visit: "已保存的 Korea Lens 行程" }, "zh-hant": taiwanCopy({ kicker: "我的旅行档案 · 已保存到此设备", choice: "选择", visit: "已保存的 Korea Lens 行程" }),
  es: { kicker: "MI ARCHIVO DE VIAJE · GUARDADO EN ESTE DISPOSITIVO", choice: "Opción", visit: "Visita de Korea Lens guardada" },
};

function localizedDuration(value: string, locale: Locale): string {
  if (locale === "en") return value;
  const replacements: Record<Exclude<Locale, "en">, Array<[RegExp, string]>> = {
    ko: [[/hours?/gi, "시간"], [/minutes?/gi, "분"], [/on site/gi, "현지"], [/locally/gi, "현지"], [/full day/gi, "하루"]],
    ja: [[/hours?/gi, "時間"], [/minutes?/gi, "分"], [/on site/gi, "現地"], [/locally/gi, "現地"], [/full day/gi, "一日"]],
    zh: [[/hours?/gi, "小时"], [/minutes?/gi, "分钟"], [/on site/gi, "现场"], [/locally/gi, "当地"], [/full day/gi, "全天"]], "zh-hant": taiwanCopy([[/hours?/gi, "小时"], [/minutes?/gi, "分钟"], [/on site/gi, "现场"], [/locally/gi, "当地"], [/full day/gi, "全天"]]),
    es: [[/hours?/gi, "h"], [/minutes?/gi, "min"], [/on site/gi, "en el lugar"], [/locally/gi, "en la zona"], [/full day/gi, "día completo"]],
  };
  return replacements[locale].reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), value);
}

export default async function SavedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await resolveLocale(params);
  const savedCopy = SAVED_LENS_COPY[locale];

  const catalog: SavedItem[] = [
    ...KOREA_LENSES.flatMap((sourceLens) => {
      const lens = localizeKoreaLens(sourceLens, locale);
      const sourceShow = getShow(lens.slug);
      const showTitle = sourceShow ? lShow(sourceShow, locale).title : lens.title.split(" — ")[0];
      const hasLocalizedChoices = locale === "en" || lens !== sourceLens;
      return lens.choices.map((choice) => ({
        id: `lens:${lens.slug}:${choice.id}`,
        title: `${showTitle} — ${hasLocalizedChoices ? choice.label : `${savedCopy.choice} ${choice.number}`}`,
        sub: `${savedCopy.visit} · ${localizedDuration(choice.durationLabel, locale)}`,
        href: lensVisitHref(lens.slug, choice.id),
        showSlugs: [lens.slug],
      }));
    }),
    ...allSpots.map(lSpotWith(locale)).map((s) => ({
      id: `spot:${s.slug}`,
      title: s.name,
      sub: s.area,
      href: `/spots/${s.slug}`,
      showSlugs: showsAtSpot(s.slug).map(({ show }) => show.slug),
    })),
    ...allRoutes.map((r) => lRoute(r, locale)).map((r) => ({
      id: `route:${r.slug}`,
      title: r.title,
      sub: `${r.days}d · ${r.city}`,
      href: `/routes/${r.slug}`,
      showSlugs: r.showSlugs,
    })),
    ...allRestaurants.map((r) => ({
      id: `food:${r.slug}`,
      title: r.name,
      sub: r.cuisine,
      href: `/food/${r.slug}`,
    })),
  ];

  return (
    <div className="editorial-index-page">
      <header className="editorial-index-hero">
        <p className="editorial-index-kicker">{savedCopy.kicker}</p>
        <SectionHeading title={dict.saved.title} as="h1" />
        <p>{dict.saved.sub}</p>
      </header>
      <div className="editorial-index-body editorial-saved-body">
        <SavedClient locale={locale} dict={dict} catalog={catalog} eligibleTitles={KOREA_LENS_PROFILES.map(({ slug }) => slug)} />
      </div>
    </div>
  );
}
