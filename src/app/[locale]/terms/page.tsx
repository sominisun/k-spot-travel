import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { getLegal } from "@/i18n/legal";
import { localeParams, resolveLocale } from "@/lib/page-utils";
import { SITE } from "@/lib/site";
import { SectionHeading } from "@/components/ui";

export function generateStaticParams() {
  return localeParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, `/terms`, { title: dict.legal.termsTitle, description: getLegal(locale).descriptions?.terms });
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict, locale } = await resolveLocale(params);
  const legal = getLegal(locale);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={webPageLd(locale, "Terms of Use", "/terms")} />
      <SectionHeading as="h1" title={dict.legal.termsTitle} />
      <p className="mt-2 text-sm text-ink-faint">
        {legal.effectiveLabel}: 2026-09-21 · {SITE.name}
      </p>
      <div className="mt-6 space-y-8">
        {legal.terms.map((s) => (
          <section key={s.h}>
            <h2 className="font-display text-xl font-bold">{s.h}</h2>
            <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-ink-soft">
              {s.ps.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      {legal.prevailNote ? (
        <p className="mt-10 border-t border-line pt-4 text-xs text-ink-faint">
          {legal.prevailNote}
        </p>
      ) : null}
    </div>
  );
}
