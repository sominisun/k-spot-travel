import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/seo";
import { taiwanCopy } from "@/i18n/traditional";
import { pageMetadata } from "@/lib/page-metadata";
import { KOREA_LENSES } from "@/data/korea-lens";
import type { Metadata } from "next";
import { localeParams, resolveLocale } from "@/lib/page-utils";
import { allShows, imageOf } from "@/lib/data";
import { lShow } from "@/lib/localize";
import { localizeKoreaLens } from "@/lib/localize-korea-lens";
import { KOREA_LENS_PROFILES } from "@/data/korea-lens-profiles";
import { MyLensClient, type MyLensShow } from "./MyLensClient";

export function generateStaticParams() {
  return localeParams();
}

const META = {
  en: {
    title: "My Korea Lens — Turn your watchlist into a Korea travel direction",
    description: "Choose three to five K-content titles and see their shared themes, city match and editor-curated next reads.",
  },
  ko: {
    title: "나의 Korea Lens — 시청 목록으로 찾는 한국 여행",
    description: "좋아한 작품 3~5개를 골라 공통 주제, 도시 매치와 에디터가 고른 다음 읽을거리를 확인하세요.",
  },
  ja: {
    title: "My Korea Lens — 視聴リストから見つける韓国旅行",
    description: "好きな作品を3〜5本選び、共通テーマ、都市マッチ、編集部が選ぶ次のガイドを見つけます。",
  },
  zh: {
    title: "My Korea Lens — 从片单找到韩国旅行方向",
    description: "选择3至5部喜欢的作品，查看共同主题、城市匹配和编辑推荐的后续阅读。",
  }, "zh-hant": taiwanCopy({
    title: "My Korea Lens — 从片单找到韩国旅行方向",
    description: "选择3至5部喜欢的作品，查看共同主题、城市匹配和编辑推荐的后续阅读。",
  }),
  es: {
    title: "My Korea Lens — Convierte tu lista en una dirección de viaje",
    description: "Elige de 3 a 5 títulos y descubre sus temas, ciudad afín y próximas lecturas editoriales.",
  },
} as const;

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ shows?: string; time?: string }>;
}): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const { shows } = await searchParams;
  const meta = META[locale];
  if (shows) {
    const og = `/og/plan?shows=${encodeURIComponent(shows)}&days=1`;
    return pageMetadata(locale, `/planner`, {
      ...meta,
      openGraph: { title: meta.title, description: meta.description, images: [og] },
      twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: [og] },
    });
  }
  return pageMetadata(locale, `/planner`, meta);
}

export default async function PlannerPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ shows?: string; time?: string }>;
}) {
  const { locale } = await resolveLocale(params);
  const sp = await searchParams;
  const profileSlugs = new Set(KOREA_LENS_PROFILES.map((profile) => profile.slug));
  const initialShows = Array.from(new Set(
    (sp.shows ?? "")
      .split(",")
      .map((slug) => slug.trim())
      .filter((slug) => profileSlugs.has(slug)),
  )).slice(0, 5);

  const shows = KOREA_LENS_PROFILES.flatMap<MyLensShow>((profile) => {
    const show = allShows.find((item) => item.slug === profile.slug);
    if (!show) return [];
    const localized = lShow(show, locale);
    const sourceLens = KOREA_LENSES.find((lens) => lens.slug === profile.slug);
    const localizedLens = sourceLens ? localizeKoreaLens(sourceLens, locale) : undefined;
    return [{
      ...profile,
      localizedNote: localizedLens?.dek ?? profile.note.en,
      visits: (sourceLens?.choices ?? []).map((choice) => {
        const lens = sourceLens!;
        return { id: choice.id, regions: [...new Set(choice.experienceIds.flatMap((id) => {
          const exp = lens.experiences.find((item) => item.id === id);
          const place = lens.places.find((item) => item.slug === exp?.placeSlug);
          return place && !exp?.isOptional ? [place.region] : [];
        }))] };
      }),
      title: localized.title,
      koreanTitle: show.koreanTitle,
      imageKey: imageOf(profile.imageSlug)?.page ?? profile.imageSlug,
      years: show.years,
    }];
  });

  return (
    <>
      <JsonLd data={webPageLd(locale, "My Korea Lens", "/planner")} />
      <MyLensClient locale={locale} shows={shows} initialShows={initialShows} initialTime={sp.time === "short" || sp.time === "full-day" ? sp.time : "open"} />
    </>
  );
}
