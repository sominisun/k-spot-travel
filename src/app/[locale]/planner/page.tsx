import type { Metadata } from "next";
import { localeParams, resolveLocale } from "@/lib/page-utils";
import { allShows } from "@/lib/data";
import { lShow } from "@/lib/localize";
import { KOREA_LENS_PROFILES } from "@/data/korea-lens-profiles";
import { MyLensClient, type MyLensShow } from "./MyLensClient";

export function generateStaticParams() {
  return localeParams();
}

const META = {
  en: {
    title: "My Korea Lens — Turn your watchlist into a Korea travel direction",
    description: "Choose three to five K-content titles and see the themes, feeling, city and Korea travel route they share.",
  },
  ko: {
    title: "나의 Korea Lens — 시청 목록으로 찾는 한국 여행",
    description: "좋아한 작품 3~5개를 골라 공통 주제, 감정, 도시와 어울리는 한국 여행 방향을 확인하세요.",
  },
  ja: {
    title: "My Korea Lens — 視聴リストから見つける韓国旅行",
    description: "好きな作品を3〜5本選び、共通するテーマ・気分・都市・韓国旅行ルートを見つけます。",
  },
  zh: {
    title: "My Korea Lens — 从片单找到韩国旅行方向",
    description: "选择3至5部喜欢的作品，找到共同的主题、感受、城市和韩国旅行路线。",
  },
  es: {
    title: "My Korea Lens — Convierte tu lista en una dirección de viaje",
    description: "Elige de 3 a 5 títulos y descubre el tema, la emoción, la ciudad y la ruta de Corea que comparten.",
  },
} as const;

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ shows?: string }>;
}): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const { shows } = await searchParams;
  const meta = META[locale];
  if (shows) {
    const og = `/og/plan?shows=${encodeURIComponent(shows)}&days=1`;
    return {
      ...meta,
      openGraph: { title: meta.title, description: meta.description, images: [og] },
      twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: [og] },
    };
  }
  return meta;
}

export default async function PlannerPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ shows?: string }>;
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
    return [{
      ...profile,
      title: localized.title,
      koreanTitle: show.koreanTitle,
      years: show.years,
    }];
  });

  return <MyLensClient locale={locale} shows={shows} initialShows={initialShows} />;
}
