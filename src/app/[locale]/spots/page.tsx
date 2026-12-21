import { JsonLd } from "@/components/JsonLd";
import { collectionLd } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";
import Link from 'next/link';
import type { Metadata } from 'next';
import { l } from '@/i18n/config';
import { localeParams, resolveLocale } from '@/lib/page-utils';
import { allSpots, showsAtSpot } from '@/lib/data';
import { lSpot, regionLabel, typeLabel } from '@/lib/localize';
import { SpotCard } from '@/components/cards';
import { SectionHeading } from '@/components/ui';
import { DiscoveryFilters } from '@/components/DiscoveryFilters';
import { DISCOVERY_LABELS } from '@/lib/navigation';
import { DISCOVERY_COPY, discoveryCount } from '@/lib/discovery-copy';
import { discoveryRegions, findPlaces, queryValue } from '@/lib/discovery';

export function generateStaticParams() { return localeParams(); }
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  return pageMetadata(locale, `/spots`, { title: DISCOVERY_LABELS[locale].places, description: DISCOVERY_COPY[locale].placesIntro });
}
export default async function SpotsPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<Record<string,string | string[] | undefined>> }) {
  const { locale, dict } = await resolveLocale(params);
  const raw = await searchParams;
  const filters = { q:queryValue(raw.q),region:queryValue(raw.region),type:queryValue(raw.type) };
  const spots = findPlaces(locale,filters);
  const copy = DISCOVERY_COPY[locale];
  const base = l(locale,'/spots');
  return <div className="editorial-index-page">
    <header className="editorial-index-hero">
      <p className="editorial-index-kicker">K-SPOT</p>
      <SectionHeading title={DISCOVERY_LABELS[locale].places} as="h1" />
      <p>{copy.placesIntro}</p>
      <div className="mt-4 flex flex-wrap gap-5">
        <Link href={l(locale,'/shows')} className="inline-flex min-h-11 items-center font-bold text-indigo underline">{copy.showLink} →</Link>
        <Link href={l(locale,'/map')} className="inline-flex min-h-11 items-center font-bold text-indigo underline">{copy.map} →</Link>
      </div>
    </header>
    <div className="editorial-index-body">
      <DiscoveryFilters locale={locale} action={base} query={filters.q} queryLabel={copy.placeQuery} fields={[
        { name:'region',label:copy.region,value:filters.region,options:discoveryRegions.map((r)=>({value:r,label:regionLabel(r,locale)})) },
        { name:'type',label:copy.type,value:filters.type,options:[...new Set(allSpots.map((s)=>s.type))].sort().map((t)=>({value:t,label:typeLabel(t,locale)})) },
      ]} />
      <p role="status" className="text-sm text-ink-soft">{discoveryCount(locale, "results", spots.length)}</p>
      {spots.length ? <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{spots.map((spot)=><SpotCard key={spot.slug} spot={lSpot(spot,locale)} locale={locale} dict={dict} showCount={showsAtSpot(spot.slug).length} />)}</div>
        : <div className="my-10 rounded-[8px] border border-line p-6"><h2 className="font-display text-xl font-bold">{copy.empty}</h2><p className="mt-2">{copy.retry}</p><Link href={base} className="mt-3 inline-flex min-h-11 items-center font-bold text-indigo underline">{copy.clear} →</Link></div>}
    </div>
    <JsonLd data={collectionLd(locale, dict.nav.spots, "/spots", allSpots.map((s) => [s.name, s.slug]))} />
  </div>;
}
