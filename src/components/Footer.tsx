import Link from "next/link";
import { l, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict";
import { discoveryNavigation, DISCOVERY_LABELS } from "@/lib/navigation";
import { PARTNERS, SITE } from "@/lib/site";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ConsentPreferencesButton } from "@/components/ConsentPreferencesButton";

export function Footer({
  locale,
  dict,
  newsletterEnabled,
}: {
  locale: Locale;
  dict: Dict;
  newsletterEnabled: boolean;
}) {
  const f = dict.footer;
  const cols = [
    {
      title: f.explore,
      links: discoveryNavigation(locale).map((item) => ({ ...item, href: l(locale, item.href) })),
    },
    {
      title: f.plan,
      links: [
        { href: l(locale, "/planner"), label: dict.nav.planner },
        { href: l(locale, "/pricing"), label: f.pricing },
        { href: l(locale, "/routes"), label: DISCOVERY_LABELS[locale].freeRoutes },
        { href: l(locale, "/map"), label: dict.nav.map },
      ],
    },
    {
      title: f.about,
      links: [
        { href: l(locale, "/about"), label: f.aboutUs },
        { href: l(locale, "/contact"), label: f.contact },
        { href: l(locale, "/privacy-policy"), label: f.privacy },
        { href: l(locale, "/terms"), label: f.terms },
      ],
    },
  ];

  return (
    <footer className="mt-20 border-t border-line bg-band">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="flex items-end gap-1 font-display tracking-tight">
            <span className="text-lg font-extrabold leading-none"><span className="text-[#f26a2e]">K</span><span className="text-[#2497c9]">SPOT</span></span>
            <span className="pb-px text-[8px] font-bold leading-none tracking-[0.16em] text-ink-faint uppercase">
              Korea Lens
            </span>
          </p>
          <p className="mt-2 max-w-sm text-sm text-ink-soft">{f.tagline}</p>
          {locale === "zh-hant" ? <details className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
            <summary className="cursor-pointer font-semibold">繁體中文用語・台灣與香港</summary>
            <p className="mt-2">以台灣常用詞彙為主：計程車（香港：的士）、公車（巴士）、飯店（酒店）。韓國地鐵統一稱「地鐵」。地圖及地址保留韓文，方便現場辨識。入境規定請依持有的護照確認。</p>
          </details> : null}
          {newsletterEnabled ? <div className="mt-4 max-w-sm">
            <p className="text-[11px] font-bold tracking-[0.18em] text-ink-faint uppercase">
              {dict.newsletter.title}
            </p>
            <p className="mt-1 text-xs text-ink-soft">{dict.newsletter.sub}</p>
            <div className="mt-2">
              <NewsletterForm locale={locale} dict={dict} compact />
            </div>
          </div> : null}
          <p className="mt-4 text-sm">
            <span className="text-[11px] font-bold tracking-[0.18em] text-ink-faint uppercase">
              {f.support}
            </span>
            <br />
            <a
              href={`mailto:${SITE.contactEmail}`}
              className="font-semibold text-indigo hover:underline"
            >
              {SITE.contactEmail}
            </a>
          </p>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-ink-faint">
            {f.disclaimer}
          </p>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-ink-faint">
            {f.affiliate}
          </p>
          <p className="mt-4 text-xs text-ink-faint">
            <a
              href={PARTNERS.visitKorea}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-2 hover:text-indigo"
            >
              VisitKorea (KTO)
            </a>
            {" · "}
            <a
              href={PARTNERS.visitSeoul}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-2 hover:text-indigo"
            >
              Visit Seoul
            </a>
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <p className="text-[11px] font-bold tracking-[0.18em] text-ink-faint uppercase">
              {col.title}
            </p>
            <ul className="mt-3 space-y-2">
              {col.links.map((link) => (
                <li key={link.href}>
                  {link.href.endsWith("/privacy-policy") || link.href.endsWith("/terms") ? <a href={link.href} className="text-sm text-ink-soft transition-colors hover:text-indigo">{link.label}</a> : <Link
                    href={link.href}
                    className="text-sm text-ink-soft transition-colors hover:text-indigo"
                  >
                    {link.label}
                  </Link>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line pb-24 pt-5 text-center text-xs md:py-5 text-ink-faint">
        © {new Date().getFullYear()} {SITE.name}. {f.madeWith} · <ConsentPreferencesButton locale={locale} />
      </div>
    </footer>
  );
}
