import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { l } from "@/i18n/config";
import { getLegal } from "@/i18n/legal";
import { localeParams, resolveLocale } from "@/lib/page-utils";
import { allShows, allSpots } from "@/lib/data";
import { SectionHeading } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return localeParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, `/about`, { title: dict.legal.aboutTitle, description: getLegal(locale).descriptions?.about });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await resolveLocale(params);
  const legal = getLegal(locale);
  const a = legal.about;

  const p1 = a.p1
    .replace("{shows}", String(allShows.length))
    .replace("{spots}", String(allSpots.length));

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <SectionHeading as="h1" title={dict.legal.aboutTitle} />
      {a.editor ? (
        <div className="mt-5 rounded-[8px] border border-line bg-band px-4 py-3">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <strong className="font-display text-lg text-ink">{a.editor.name}</strong>
            <span className="text-xs font-semibold text-ink-faint">({a.editor.note})</span>
            <span className="text-xs font-semibold text-ink-faint">· {a.editor.updatedLabel}: <time dateTime={a.editor.updated}>{a.editor.updated}</time></span>
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{a.editor.bio}</p>
        </div>
      ) : null}

      <div className="mt-6 space-y-5 leading-relaxed text-ink-soft">
        <p>
          <strong className="text-ink">{dict.footer.tagline}</strong> {p1}
        </p>
        <p>{a.p2}</p>
      </div>

      <section className="mt-9">
        <h2 className="font-display text-2xl font-bold">{a.policyTitle}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-soft">
          {a.bullets.map((item) => (
            <li key={item.b}>
              <strong className="text-ink">{item.b}</strong> {item.t}
            </li>
          ))}
        </ul>
      </section>

      {a.method ? (
        <section className="mt-9">
          <h2 className="font-display text-2xl font-bold">{a.method.title}</h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {a.method.steps.map((step, index) => (
              <li key={step.b} className="rounded-[8px] border border-line bg-paper p-4">
                <span className="text-xs font-bold text-indigo">{String(index + 1).padStart(2, "0")}</span>
                <strong className="mt-1 block text-ink">{step.b}</strong>
                <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{step.t}</span>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <p className="mt-9 text-sm text-ink-soft">
        {a.contactLead}{" "}
        <Link
          href={l(locale, "/contact")}
          className="font-bold text-indigo underline underline-offset-2"
        >
          {dict.footer.contact} →
        </Link>
      </p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${SITE.url}/${locale}/about`,
          ...(a.editor ? { dateModified: a.editor.updated } : {}),
          mainEntity: {
            "@type": "Organization",
            name: SITE.name,
            url: SITE.url,
            logo: `${SITE.url}/kspot-seal.png`,
            contactPoint: { "@type": "ContactPoint", contactType: "editorial", email: SITE.contactEmail },
            ...(a.editor ? { employee: { "@type": "Person", name: a.editor.name, description: a.editor.bio, jobTitle: "Editor" } } : {}),
          },
        }}
      />
    </div>
  );
}
