import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { localeParams, resolveLocale } from "@/lib/page-utils";
import { l } from "@/i18n/config";
import { EDITION_DISCOVERY } from "@/data/edition-discovery";
import { oldSeoulEdition } from "@/data/old-seoul-edition";
import { DISCOVERY_LABELS } from "@/lib/navigation";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  return pageMetadata(locale, `/editions`, { title: `Trip Editions — ${EDITION_DISCOVERY[locale].title}`, description: EDITION_DISCOVERY[locale].intro, alternates: { canonical: l(locale, "/editions") } });
}

export default async function EditionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await resolveLocale(params);
  const copy = EDITION_DISCOVERY[locale];
  const product = oldSeoulEdition.product;
  const href = l(locale, "/editions/old-seoul-on-screen");
  return (
    <div className="editorial-index-page">
      <JsonLd data={webPageLd(locale, "Trip Editions", "/editions")} />
      <header className="editorial-index-hero">
        <p className="editorial-index-kicker">TRIP EDITIONS</p>
        <h1 className="font-display text-4xl font-bold text-indigo sm:text-5xl">{copy.title}</h1>
        <p>{copy.intro}</p>
      </header>
      <div className="editorial-index-body">
        <article className="my-8 grid items-start gap-8 border-t border-line pt-8 md:grid-cols-[minmax(0,0.65fr)_minmax(0,1fr)]">
          <Link href={href} className="block bg-white p-3 shadow-lg" aria-label={`${copy.browse}: ${product.shortName}`}>
            <Image src="/editions/old-seoul-on-screen/sample-cover.png" width={420} height={594} sizes="(min-width: 768px) 35vw, 90vw" alt={product.shortName} className="h-auto w-full" />
          </Link>
          <div>
            <p className="text-sm font-semibold text-ink-soft">SEOUL · 01 · {copy.format}</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-indigo">{product.shortName}</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">{copy.fit}</p>
            <p className="mt-6 font-display text-3xl font-bold">{product.price}</p>
            <Link href={href} className="mt-5 inline-flex min-h-12 items-center rounded-md bg-indigo px-5 py-3 font-semibold text-white">{copy.browse} →</Link>
            <p className="mt-8 text-sm"><Link className="underline underline-offset-4" href={l(locale, "/routes")}>{DISCOVERY_LABELS[locale].freeRoutes} →</Link></p>
          </div>
        </article>
      </div>
    </div>
  );
}
