import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { l } from "@/i18n/config";
import { getLegal } from "@/i18n/legal";
import { localeParams, resolveLocale } from "@/lib/page-utils";
import { COMMUNITY, SITE } from "@/lib/site";
import { Icon, SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CAPABILITIES } from "@/lib/capabilities";

export function generateStaticParams() {
  return localeParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, `/contact`, { title: dict.legal.contactTitle, description: getLegal(locale).descriptions?.contact });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await resolveLocale(params);
  const legal = getLegal(locale);
  const c = legal.contact;

  const rows = [
    {
      title: c.rows[0].title,
      body: SITE.contactEmail,
      href: `mailto:${SITE.contactEmail}` as string | null,
      note: c.rows[0].note,
    },
    SITE_CAPABILITIES.discord ? {
      title: c.rows[1].title,
      body: c.rows[1].body ?? "Discord",
      href: COMMUNITY.discordInvite,
      note: c.rows[1].note,
    } : null,
    {
      title: c.rows[2].title,
      body: c.rows[2].body ?? "",
      href: null as string | null,
      note: c.rows[2].note,
    },
  ].filter((row): row is NonNullable<typeof row> => row !== null);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={webPageLd(locale, "Contact", "/contact")} />
      <SectionHeading as="h1" title={dict.legal.contactTitle} />
      {SITE_CAPABILITIES.contactForm ? <div className="mt-6 rounded-[8px] border-2 border-indigo/25 p-5">
        <h2 className="font-display text-lg font-bold">{dict.contactForm.title}</h2>
        <p className="mt-1 mb-4 text-sm text-ink-soft">{dict.contactForm.sub}</p>
        <ContactForm locale={locale} dict={dict} />
      </div> : null}
      <div className="mt-6 space-y-3">
        {rows.map((r) => (
          <div key={r.title} className="rounded-[8px] border border-line p-5">
            <h2 className="font-display font-bold">{r.title}</h2>
            {r.href ? (
              <a
                href={r.href}
                className="mt-1 inline-flex items-center gap-1.5 font-bold text-indigo hover:underline"
                target={r.href.startsWith("http") ? "_blank" : undefined}
                rel={r.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {r.body} <Icon name="external" size={13} />
              </a>
            ) : (
              <p className="mt-1 font-bold text-ink">{r.body}</p>
            )}
            <p className="mt-1.5 text-sm text-ink-soft">{r.note}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-ink-soft">
        {c.outro1} “{dict.common.reportInfo}” {c.outro2}{" "}
        <Link
          href={l(locale, "/about")}
          className="font-bold text-indigo underline underline-offset-2"
        >
          {c.outroLinkLabel}
        </Link>
      </p>
    </div>
  );
}
