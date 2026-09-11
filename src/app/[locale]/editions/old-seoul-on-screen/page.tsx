import type { Metadata } from "next";
import Link from "next/link";
import { LOCALES, l } from "@/i18n/config";
import { oldSeoulEdition as edition } from "@/data/old-seoul-edition";
import { resolveLocale } from "@/lib/page-utils";
import { EditionCheckoutButton } from "@/components/EditionCheckoutButton";
import { EditionAnalytics } from "@/components/EditionAnalytics";
import { SITE_CAPABILITIES } from "@/lib/capabilities";
import styles from "./OldSeoulEdition.module.css";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await resolveLocale(params);
  return {
    title: `${edition.product.shortName} | K-SPOT Trip Edition 01`,
    description: edition.product.promise,
  };
}

export default async function OldSeoulEditionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await resolveLocale(params);

  return (
    <main className={styles.page}>
      <EditionAnalytics editionSlug="old-seoul-on-screen" />
      <header className={styles.hero}>
        <div className={styles.heroPaper} aria-hidden="true" />
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb}>
            <Link href={l(locale, "/")}>K-SPOT</Link>
            <span>/</span>
            <Link href={l(locale, "/#trip-editions")}>Trip Editions</Link>
          </nav>
          <p className={styles.kicker}>{edition.freePage.kicker}</p>
          <h1>{edition.product.shortName}</h1>
          <p className={styles.subtitle}>{edition.product.subtitle}</p>
          <p className={styles.deck}>{edition.freePage.deck}</p>
          <div className={styles.heroActions}>
            <EditionCheckoutButton locale={locale} source="edition-hero" enabled={SITE_CAPABILITIES.tripEditionCheckout} className={styles.buyButton}>
              Take this edition - {edition.product.price}
            </EditionCheckoutButton>
            <a className={styles.readButton} href="#free-trip-cut">
              Read the free Trip Cut
            </a>
          </div>
          <dl className={styles.productMeta}>
            <div><dt>FORMAT</dt><dd>{edition.product.format}</dd></div>
            <div><dt>BEST DAYS</dt><dd>{edition.day.recommendedDays}</dd></div>
            <div><dt>CHECKED</dt><dd>{edition.product.verifiedOn}</dd></div>
          </dl>
        </div>
        <div className={styles.routePoster} aria-label="Four-act route preview">
          <span className={styles.posterTab}>SEOUL · ONE DAY</span>
          <div className={styles.routeLine} aria-hidden="true" />
          {edition.stops.map((stop, index) => (
            <div className={styles.routeStop} key={stop.name}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><small>{stop.act}</small><strong>{stop.koreanName}</strong><p>{stop.arrival} · {stop.stay}</p></div>
            </div>
          ))}
          <p className={styles.posterNote}>PALACE STONE → HANOK LANES → MARKET STEAM → CONCRETE ARCADE</p>
        </div>
      </header>

      <section className={styles.story}>
        <div>
          <p className={styles.kicker}>THE STORY OF THE DAY</p>
          <h2>{edition.freePage.essayTitle}</h2>
        </div>
        <div className={styles.storyCopy}>
          {edition.freePage.essay.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className={styles.legend}>
            {edition.legend.map((item) => <div key={item.label}><span>{item.label}</span><p>{item.meaning}</p></div>)}
          </div>
        </div>
      </section>

      <section id="free-trip-cut" className={styles.tripCut}>
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>FREE TRIP CUT</p>
          <h2>{edition.freePage.tripCutTitle}</h2>
          <p>Enough to decide whether this is your Seoul day. The paid edition adds exact transfers, Korean address cards, QR navigation and every fallback.</p>
        </div>
        <ol>
          {edition.stops.map((stop, index) => (
            <li key={stop.name}>
              <span className={styles.stopNumber}>{String(index + 1).padStart(2, "0")}</span>
              <div className={styles.stopTime}><strong>{stop.arrival}</strong><small>{stop.stay}</small></div>
              <div className={styles.stopCopy}>
                <span>{stop.connection}</span>
                <h3>{stop.name}</h3>
                <p>{stop.screenContext}</p>
                <small>{stop.entrance}</small>
              </div>
            </li>
          ))}
        </ol>
        <div className={styles.dayFacts}>
          <div><span>WALK</span><strong>{edition.day.distance}</strong></div>
          <div><span>DIFFICULTY</span><strong>{edition.day.difficulty}</strong></div>
          <div><span>DAY BUDGET</span><strong>{edition.day.budget}</strong></div>
        </div>
      </section>

      <section className={styles.practical}>
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>VISIT RESPONSIBLY</p>
          <h2>The practical facts stay free.</h2>
        </div>
        <div className={styles.safetyGrid}>
          {edition.freePage.safety.map((item, index) => <article key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></article>)}
        </div>
      </section>

      <section className={styles.samples}>
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>INSIDE THE PAID EDITION</p>
          <h2>Two pages from the field-ready PDF.</h2>
          <p>The edition is designed for a phone screen and for printing. It is a separate travel tool, not this webpage saved as a PDF.</p>
        </div>
        <div className={styles.sampleGrid}>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/editions/old-seoul-on-screen/sample-cover.png" alt="Cover of Old Seoul on Screen Trip Edition" />
            <figcaption>01 · COVER AND DAY PROMISE</figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/editions/old-seoul-on-screen/sample-map.png" alt="Day map and timing page from Old Seoul on Screen" />
            <figcaption>03 · ROUTE, TIMING AND TRANSFER LOGIC</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.included}>
        <div>
          <p className={styles.kicker}>K-SPOT TRIP EDITION 01</p>
          <h2>Carry the sequence, not another pin list.</h2>
          <p>{edition.product.promise}</p>
        </div>
        <div className={styles.includedCard}>
          <div className={styles.priceRow}><strong>{edition.product.price}</strong><span>ONE-TIME · PDF</span></div>
          <ul>
            <li>10 edited pages with one tested day order</li>
            <li>Arrival, stay, transfer and buffer for every act</li>
            <li>Korean address cards and map QR codes</li>
            <li>Food ordering help and walk-in strategy</li>
            <li>Rain, low-energy, late-start, Monday and Sunday versions</li>
            <li>Sources, version and information date</li>
          </ul>
          <EditionCheckoutButton locale={locale} source="edition-card" enabled={SITE_CAPABILITIES.tripEditionCheckout} className={styles.purchaseButton}>
            Take this edition
          </EditionCheckoutButton>
          <p>{edition.product.delivery}</p>
          <p>{edition.product.refund}</p>
        </div>
      </section>

      <section className={styles.sources}>
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>SOURCES AND FRESHNESS</p>
          <h2>What was checked.</h2>
          <p>{edition.updatePolicy}</p>
        </div>
        <ol>
          {edition.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a><span>{source.supports}</span></li>)}
        </ol>
      </section>
    </main>
  );
}
