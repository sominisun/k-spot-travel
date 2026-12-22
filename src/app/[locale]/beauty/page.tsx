import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import { l } from "@/i18n/config";
import { localeParams, resolveLocale } from "@/lib/page-utils";
import { allBeautyGuides } from "@/lib/data";
import { lBeauty } from "@/lib/localize";
import { PARTNERS } from "@/lib/site";
import { SourcedImage } from "@/components/SourcedImage";
import { Icon, Pill, SectionHeading, TipBox } from "@/components/ui";
import { AdSlot } from "@/components/AdSlot";
import { ADSENSE } from "@/lib/site";

export function generateStaticParams() {
  return localeParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, `/beauty`, { title: dict.beauty.title, description: dict.beauty.sub });
}

export default async function BeautyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await resolveLocale(params);
  const guides = allBeautyGuides.map((g) => lBeauty(g, locale));

  const buyFromHome = [
    { name: "Olive Young Global", href: PARTNERS.oliveYoungGlobal, note: "The source, shipped worldwide" },
    { name: "StyleKorean", href: PARTNERS.styleKorean, note: "Deep catalog, frequent bundles" },
    { name: "YesStyle", href: PARTNERS.yesStyle, note: "Beauty + fashion, 50+ countries" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={webPageLd(locale, "K-Beauty Shortlist", "/beauty")} />
      <div className="grid items-center gap-8 lg:grid-cols-[7fr_5fr]">
        <div>
          <SectionHeading as="h1" title={dict.beauty.title} />
          <p className="mt-2 max-w-2xl text-ink-soft">{dict.beauty.sub}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {guides.map((g) => (
              <a
                key={g.slug}
                href={`#${g.slug}`}
                className="rounded-[8px] border border-line px-3 py-1.5 text-[13px] font-semibold text-ink-soft hover:border-indigo hover:text-indigo"
              >
                {g.title}
              </a>
            ))}
          </div>
        </div>
        <SourcedImage slug="hero-beauty" alt="Myeongdong beauty shopping" ratio="aspect-[3/2]" />
      </div>

      {/* Buy in Korea vs from home */}
      <section className="mt-10 grid gap-5 lg:grid-cols-2">
        <div className="rounded-[8px] border border-line p-5">
          <h2 className="font-display text-lg font-bold">{dict.beauty.buyInKorea}</h2>
          <p className="mt-1.5 text-sm text-ink-soft">
            Olive Young Myeongdong Town flagship + any large branch.{" "}
            <Link
              href={l(locale, "/guide/kbeauty-shopping-seoul")}
              className="font-bold text-indigo underline underline-offset-2"
            >
              The full playbook →
            </Link>
          </p>
          <p className="mt-2 text-xs text-ink-faint">
            {dict.beauty.taxTip}: ₩15,000+ → instant refund at the register with your passport.
          </p>
        </div>
        <div className="rounded-[8px] border border-line p-5">
          <h2 className="font-display text-lg font-bold">{dict.beauty.buyFromHome}</h2>
          <ul className="mt-2 space-y-2">
            {buyFromHome.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="group flex items-center justify-between rounded-[8px] border border-line px-3 py-2 hover:border-indigo"
                >
                  <span className="text-sm font-bold group-hover:text-indigo">{s.name}</span>
                  <span className="flex items-center gap-1.5 text-xs text-ink-faint">
                    {s.note} <Icon name="external" size={12} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {locale === "en" ? (
        <>
          <p className="mt-3 text-xs text-ink-faint">
            Olive Young Global, StyleKorean and YesStyle links may be affiliate links: if you buy through them we may earn a commission at no extra cost to you.
          </p>

          <section className="mt-10 rounded-[8px] border border-line bg-band p-5">
            <h2 className="font-display text-xl font-bold">How to read this page</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">
              This is an editor’s shortlist for a first basket, grouped by what you came for. It is not a lab test or medical advice, and the products were not tested for this page. Prices are approximate US-dollar hints that move with promotions. If your skin reacts easily, read the ingredient list and patch-test before a full day out.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold">Before you pay</h2>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { b: "Carry your passport.", t: "The instant tax refund is taken off at the register only when you show the passport itself. Each payment must be at least ₩15,000 and under ₩1,000,000, and the total for one trip under ₩5,000,000." },
                { b: "Keep refunded items sealed.", t: "Tax-free goods are meant to leave Korea unopened. Buy a travel size if you want to use something during the trip." },
                { b: "Plan for the liquids rule.", t: "In a carry-on, liquids and gels must be in containers of 100 ml or less inside one resealable 1-litre bag. Toners, essences and sunscreens above that go in checked luggage." },
                { b: "Read the date on the box.", t: "Korean packaging prints either a made-on date (제조) or a use-by date (까지). Check which one you are looking at before stocking up." },
              ].map((step, index) => (
                <li key={step.b} className="rounded-[8px] border border-line bg-paper p-4">
                  <span className="text-xs font-bold text-indigo">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 block text-ink">{step.b}</strong>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{step.t}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-xs text-ink-faint">
              Refund limits:{" "}
              <a href="https://english.visitseoul.net/Tax-Refund/Tax-Refund" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-indigo">Visit Seoul, Tax Refund</a>
              . Some stores set a higher minimum. Checked 2026-12-21.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-indigo">
              <li><Link href={l(locale, "/guide/kbeauty-shopping-seoul")} className="hover:underline">Olive Young store playbook →</Link></li>
              <li><Link href={l(locale, "/guide/money-cards-tax-refund")} className="hover:underline">Cards, cash and tax refunds →</Link></li>
              <li><Link href={l(locale, "/guide/seoul-neighborhoods-for-fans")} className="hover:underline">Where to stay near the shops →</Link></li>
            </ul>
          </section>
        </>
      ) : null}

      <AdSlot slot={ADSENSE.slotList} className="mt-8" />

      {/* Guides */}
      <div className="mt-10 space-y-10">
        {guides.map((g) => (
          <section key={g.slug} id={g.slug} className="scroll-mt-20 border-t border-line pt-8">
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone="indigo">{g.category}</Pill>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold">{g.title}</h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-ink-soft">{g.description}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.picks.map((p) => (
                <div key={p.name} className="rounded-[8px] border border-line p-4">
                  {p.brand ? (
                    <p className="text-[11px] font-bold tracking-wide text-ink-faint uppercase">
                      {p.brand}
                    </p>
                  ) : null}
                  <p className="mt-0.5 font-bold">{p.name}</p>
                  <p className="mt-1 text-sm text-ink-soft">{p.why}</p>
                  {p.priceHintUSD ? (
                    <p className="mt-1.5 text-xs font-bold text-celadon">{p.priceHintUSD}</p>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-3">
              <p className="text-sm text-ink-soft">
                <span className="font-bold">{dict.beauty.buyInKorea}: </span>
                {g.whereToBuy}
              </p>
              {g.oliveYoungTip ? (
                <TipBox label={dict.beauty.taxTip}>{g.oliveYoungTip}</TipBox>
              ) : null}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
