import { JsonLd } from "@/components/JsonLd";
import { collectionLd } from "@/lib/seo";
import { allShows } from "@/lib/data";
import { pageMetadata } from "@/lib/page-metadata";
import Link from 'next/link';
import type { Metadata } from 'next';
import { l } from '@/i18n/config';
import { localeParams, resolveLocale } from '@/lib/page-utils';
import { OTT_LABELS } from '@/lib/data';
import { lShow, regionLabel } from '@/lib/localize';
import { ShowCard } from '@/components/cards';
import { SectionHeading } from '@/components/ui';
import { DiscoveryFilters } from '@/components/DiscoveryFilters';
import { DISCOVERY_LABELS } from '@/lib/navigation';
import { DISCOVERY_COPY, discoveryCount } from '@/lib/discovery-copy';
import { discoveryRegions, findShows, queryValue, showRegions } from '@/lib/discovery';
import { KOREA_LENS_PROFILES } from '@/data/korea-lens-profiles';
import { VisitComparison } from '@/components/VisitComparison';
import { COMPARISON_COPY } from '@/data/visit-comparison';

export function generateStaticParams() { return localeParams(); }
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  return pageMetadata(locale, `/shows`, { title: DISCOVERY_LABELS[locale].stories, description: DISCOVERY_COPY[locale].showsIntro });
}
export default async function ShowsPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { locale, dict } = await resolveLocale(params);
  const raw = await searchParams;
  const filters = { q: queryValue(raw.q), region: queryValue(raw.region), ott: queryValue(raw.ott), status: queryValue(raw.status) };
  const shows = findShows(locale, filters);
  const copy = DISCOVERY_COPY[locale];
  const base = l(locale, '/shows');
  const lensIds = new Set(KOREA_LENS_PROFILES.map((p) => p.slug));
  return <div className="editorial-index-page">
    <header className="editorial-index-hero">
      <p className="editorial-index-kicker">KOREA LENS</p>
      <SectionHeading title={DISCOVERY_LABELS[locale].stories} as="h1" />
      <p>{copy.showsIntro}</p>
      <Link href={l(locale, '/spots')} className="mt-4 inline-flex min-h-11 items-center font-bold text-indigo underline">{copy.placeLink} →</Link>
    </header>
    <div className="editorial-index-body">
      <DiscoveryFilters locale={locale} action={base} query={filters.q} queryLabel={copy.showQuery} fields={[
        { name: 'region', label: copy.region, value: filters.region, options: discoveryRegions.map((r) => ({ value:r, label:regionLabel(r,locale) })) },
        { name:'ott', label:copy.platform, value:filters.ott, options:Object.entries(OTT_LABELS).map(([value,label])=>({value,label})) },
        { name:'status',label:copy.status,value:filters.status,options:[{value:'trending',label:dict.common.trending},{value:'evergreen',label:dict.common.evergreen}] },
      ]} />
      <p role="status" className="text-sm text-ink-soft">{discoveryCount(locale, "results", shows.length)} · {discoveryCount(locale, "lens", shows.filter((s)=>lensIds.has(s.slug)).length)}</p>
      <VisitComparison locale={locale} slugs={shows.map(show => show.slug)} />
      {shows.length > 0 && <h2 id="all-stories" className="mt-8 scroll-mt-24 font-display text-2xl font-bold">{COMPARISON_COPY[locale].labels.all}</h2>}
      {shows.length ? <div className="editorial-show-grid mt-6 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shows.map((show) => <div className="min-w-0" key={show.slug}>
          <p className="mb-3 text-sm font-semibold text-indigo">{showRegions(show).map((r)=>regionLabel(r,locale)).join(' · ')} · {lensIds.has(show.slug) ? 'Korea Lens' : copy.guides}</p>
          <ShowCard show={lShow(show,locale)} locale={locale} dict={dict} />
        </div>)}
      </div> : <div className="my-10 rounded-[8px] border border-line p-6"><h2 className="font-display text-xl font-bold">{copy.empty}</h2><p className="mt-2">{copy.retry}</p><Link href={base} className="mt-3 inline-flex min-h-11 items-center font-bold text-indigo underline">{copy.clear} →</Link></div>}
    </div>
    <JsonLd data={collectionLd(locale, dict.nav.shows, "/shows", allShows.map((s) => [s.title, s.slug]))} />
  </div>;
}
