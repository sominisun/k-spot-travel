import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/seo";
import { EDITION_PDF_COPY } from "@/data/edition-pdf-copy";
import { EDITION_WEB_LABELS } from "@/data/edition-web-labels";
import { pageMetadata } from "@/lib/page-metadata";
import { EDITION_OPERATIONS } from "@/data/edition-operations-copy";
import { EDITION_PURCHASE_COPY } from "@/data/edition-purchase-copy";
import { EDITION_ROUTE_COPY } from "@/data/edition-route-copy";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PUBLISHED_LOCALES, l } from "@/i18n/config";
import { oldSeoulEdition as edition } from "@/data/old-seoul-edition";
import { resolveLocale } from "@/lib/page-utils";
import { EditionCheckoutButton } from "@/components/EditionCheckoutButton";
import { EditionAnalytics } from "@/components/EditionAnalytics";
import { SITE_CAPABILITIES } from "@/lib/capabilities";
import { EditionPlanBMap } from "@/components/EditionPlanBMap";
import { editionMapDrawing } from "@/lib/edition-map-drawing";
import styles from "./OldSeoulEdition.module.css";

export function generateStaticParams() {
  return PUBLISHED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  return pageMetadata(locale, `/editions/old-seoul-on-screen`, {
    title: `${edition.product.shortName} | K-SPOT Trip Edition 01`,
    description: EDITION_PURCHASE_COPY[locale].promise,
  });
}

export default async function OldSeoulEditionPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ plan_b?: string | string[] }>;
}) {
  const { locale } = await resolveLocale(params);
  const copy = EDITION_PURCHASE_COPY[locale];
  const pdf = EDITION_PDF_COPY[locale];
  const labels = EDITION_WEB_LABELS[locale];
  const routeCopy = EDITION_ROUTE_COPY[locale];
  const operations = EDITION_OPERATIONS[locale];
  const requestedChoice = (await searchParams).plan_b;
  const initialChoice = typeof requestedChoice === "string" && edition.alternatives.some((item) => item.id === requestedChoice)
    ? requestedChoice
    : "rain";

  return (
    <div className={styles.page}>
      <JsonLd data={webPageLd(locale, "Old Seoul on Screen Trip Edition", "/editions/old-seoul-on-screen")} />
      <EditionAnalytics editionSlug="old-seoul-on-screen" />
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb}>
            <Link href={l(locale, "/")}>K-SPOT</Link>
            <span>/</span>
            <Link href={l(locale, "/#trip-editions")}>Trip Editions</Link>
          </nav>
          <p className={styles.kicker}>{edition.freePage.kicker}</p>
          <h1>{pdf.title}</h1>
          <p className={styles.subtitle}>{copy.subtitle}</p>
          <p className={styles.deck}>{copy.deck}</p>
          <div className={styles.heroActions}>
            <EditionCheckoutButton locale={locale} source="edition-hero" enabled={SITE_CAPABILITIES.tripEditionCheckout} className={styles.buyButton}>
              {copy.buy} · {edition.product.price}
            </EditionCheckoutButton>
            <a className={styles.readButton} href="#free-trip-cut">
              {copy.freePlan}
            </a>
          </div>
          <dl className={styles.productMeta}>
            <div><dt>{copy.formatLabel}</dt><dd>{copy.format}</dd></div>
            <div><dt>{copy.bestDays}</dt><dd>{copy.recommendedDays}</dd></div>
            <div><dt>{copy.revised}</dt><dd>{edition.product.revisedOn}</dd></div>
          </dl>
          <p>{copy.languageNote}</p>
          <nav className={styles.dayShortcuts} aria-label={copy.nextStep}>
            <a href="#free-trip-cut">{copy.route}</a>
            <a href="#day-plan-b">{copy.alternative}</a>
            <a href="#edition-samples">{copy.previews}</a>
          </nav>
        </div>
        <figure className={styles.heroPhoto}>
          <Image src={edition.stops[2].photo.file} alt={pdf.photos[2]} width={1600} height={895} sizes="(max-width: 920px) 100vw, 50vw" priority />
          <figcaption>Gwangjang Market · Bgag / CC0</figcaption>
          <p>{labels.films}</p>
          <span>09:00–17:00 · {labels.day}</span>
        </figure>
      </header>

      <section id="free-trip-cut" className={styles.tripCut}>
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>{routeCopy.freeKicker}</p>
          <h2>{routeCopy.freeTitle}</h2>
          <p>{routeCopy.freeIntro}</p>
        </div>
        <div className={styles.startHere}>
          <h3>{routeCopy.startTitle}</h3>
          <p>{routeCopy.startBody}</p>
          <div className={styles.dayShortcuts}>
            <a href={`https://map.naver.com/p/search/${encodeURIComponent(edition.stops[0].naverQuery)}`} target="_blank" rel="noopener noreferrer">{routeCopy.openStart} ↗</a>
            <a href={`/editions/old-seoul-on-screen/${locale}/sample-map.png`} target="_blank" rel="noopener noreferrer">{routeCopy.openMap} ↗</a>
          </div>
          <p>{routeCopy.directionsHelp}</p>
        </div>
        <ol>
          {edition.stops.map((stop, index) => (
            <li key={stop.name} id={`day-stop-${index + 1}`}>
              <span className={styles.stopNumber}>{String(index + 1).padStart(2, "0")}</span>
              <div className={styles.stopTime}><strong>{stop.arrival}</strong><small>{operations.stays[index]}</small></div>
              <div className={styles.stopCopy}>
                <span>{index === 0 ? labels.pairing : labels.confirmed}</span>
                <h3>{routeCopy.stopNames[index]}</h3>
                <p>{routeCopy.stopContexts[index]}</p>
                <small>{routeCopy.entrances[index]}</small>
                <div className={styles.stopActions}>
                  <a href={stop.entryCandidateUrl ?? `https://map.naver.com/p/search/${encodeURIComponent(stop.naverQuery)}`} target="_blank" rel="noopener noreferrer">
                    {routeCopy.openStops[index]} ↗
                  </a>
                  <details>
                    <summary>{index < 3 ? `${routeCopy.next}: ${routeCopy.stopNames[index + 1]} · ${stop.depart}` : `${routeCopy.finish} · ${stop.depart}`}</summary>
                    <p>{routeCopy.routes[index]}</p>
                    {index < 3 && <>
                      <p>{routeCopy.transferNotes[index]}</p>
                      <a href={`#day-stop-${index + 2}`}>{routeCopy.seeStop} {String(index + 2).padStart(2, "0")} · {routeCopy.stopNames[index + 1]} →</a>
                    </>}
                  </details>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className={styles.dayFacts}>
          <div><span>{routeCopy.walk}</span><strong>{operations.facts[0]}</strong></div>
          <div><span>{routeCopy.difficulty}</span><strong>{operations.facts[1]}</strong></div>
          <div><span>{routeCopy.budget}</span><strong>{operations.facts[2]}</strong></div>
        </div>
        <details className={styles.entranceReferences} id="day-operating-details">
          <summary>{routeCopy.details}</summary>
          <p>{routeCopy.directionsHelp}</p>
          <div className={styles.entranceGrid}>
            {edition.stops.map((stop, index) => <article key={stop.name}>
              <h3>{String(index + 1).padStart(2, "0")} · {routeCopy.stopNames[index]}</h3>
              <p>{stop.arrival}–{stop.depart} · {operations.stays[index]}</p>
              <p><strong>{routeCopy.hours}:</strong> {operations.hours[index]}</p>
              <p><strong>{routeCopy.price}:</strong> {operations.prices[index]}</p>
              <p>{routeCopy.routes[index]}</p>
              <p><strong>{routeCopy.alternative}:</strong> {operations.alternatives[index]}</p>
            </article>)}
          </div>
          <p>{routeCopy.transferNotes[1]}</p>
          <p><strong>{routeCopy.craftMuseum}:</strong> {operations.museum}</p>
          <p><strong>{routeCopy.monday}:</strong> {operations.monday}</p>
          <p><strong>{routeCopy.sunday}:</strong> {operations.sunday}</p>
        </details>
      </section>

      <details lang="en" className={styles.story}>
        <summary>{labels.essay}</summary>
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
      </details>

      <section className={styles.practical}>
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>{operations.labels[1]}</p>
          <h2>{operations.labels[0]}</h2>
        </div>
        <div className={styles.safetyGrid}>
          {operations.safety.map((item, index) => <article key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></article>)}
        </div>
        <details className={styles.entranceReferences}>
          <summary>{operations.labels[7]}</summary>
          <div lang="en">
        <details className={styles.entranceReferences}>
          <summary>Recognize Daehanmun and Anguk Exit 1</summary>
          <p>Archive photographs for recognition, with dates and reuse rights. Current barriers and signs may differ. The market gates are mapped below; entrance photographs for the market and Sewoon are still unverified.</p>
          <div className={styles.entranceGrid}>
            {edition.stops.slice(0, 2).map((stop) => <figure key={stop.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={stop.photo.file} alt={stop.photo.caption} loading="lazy" />
              <figcaption>
                <strong>{stop.photo.caption}</strong>
                <a href={stop.photo.source} target="_blank" rel="noopener noreferrer">{stop.photo.title} · {stop.photo.artist} · Wikimedia Commons</a>
                <a href={stop.photo.licenseUrl} target="_blank" rel="noopener noreferrer">{stop.photo.license}</a>
                <span>Resized; no crop. Image adaptations retain the source license.</span>
              </figcaption>
            </figure>)}
          </div>
        </details>
        <details className={styles.entranceReferences} id="map-estimates">
          <summary>Compare walking, transit and car estimates</summary>
          <p>{edition.mapReview.summary}</p>
          <p>{edition.mapReview.timingNote}</p>
          <div className={styles.entranceGrid}>
            {edition.mapReview.routes.map((route) => <article key={route.id}>
              <h3>{route.title}</h3>
              <p>{route.coverage}</p>
              <ul>
                {route.modes.map((mode) => <li key={mode.label}>
                  <a href={mode.url} target="_blank" rel="noopener noreferrer">
                    {mode.label}: {mode.minutes === null ? "no route returned" : `${mode.minutes} min`}
                    {mode.meters !== null ? ` · ${mode.meters >= 1000 ? `${mode.meters / 1000} km` : `${mode.meters} m`}` : ""} ↗
                  </a>
                  <p>{mode.note}</p>
                </li>)}
              </ul>
            </article>)}
          </div>
        </details>
        <details className={styles.entranceReferences} id="access-evidence">
          <summary>Exit guidance, field checks and journey times</summary>
          <p>{edition.accessReview.summary}</p>
          <p>{edition.accessReview.timingNote}</p>
          <div className={styles.entranceGrid}>
            {edition.accessReview.items.map((item) => <article key={item.id}>
              <h3>{item.title}</h3>
              <p><strong>{item.basis}</strong>{item.checkedAt ? ` · desk-checked ${item.checkedAt}` : ""}</p>
              <p>{item.confirmed}</p>
              <p>Still to check: {item.pending}</p>
              {item.source && <a href={item.source} target="_blank" rel="noopener noreferrer">Open the official source ↗</a>}
              {item.additionalSources.map((source) => <p key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a></p>)}
            </article>)}
          </div>
        </details>
          </div>
        </details>
      </section>

      <section className={styles.samples} aria-label={routeCopy.planGroup}>
        <EditionPlanBMap drawing={editionMapDrawing()} initialChoice={initialChoice} locale={locale} />
      </section>

      <section className={styles.samples} id="edition-samples">
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>{copy.sampleKicker}</p>
          <h2>{copy.sampleTitle}</h2>
          <p>{copy.sampleIntro}</p>
        </div>
        <div className={styles.sampleGrid}>
          {[{ file: "sample-map", page: "03", label: copy.samples[0] }, { file: "sample-transfers", page: "08", label: copy.samples[1] }, { file: "sample-plan-b", page: "09", label: copy.samples[2] }].map((sample) => <figure key={sample.file}>
            <a href={`/editions/old-seoul-on-screen/${locale}/${sample.file}.png`} target="_blank" rel="noopener noreferrer" aria-label={`${copy.enlarge}: ${sample.label}`}>
              <Image src={`/editions/old-seoul-on-screen/${locale}/${sample.file}.png`} alt={`${sample.page} · ${sample.label}`} width={1080} height={2400} sizes="(max-width: 680px) 100vw, 33vw" />
            </a>
            <figcaption>{sample.page} · {sample.label} · {copy.tap}</figcaption>
          </figure>)}
        </div>
      </section>

      <section className={styles.included}>
        <div>
          <p className={styles.kicker}>K-SPOT TRIP EDITION 01</p>
          <h2>{copy.title}</h2>
          <p>{copy.promise}</p>
          <div className={styles.valueNotes}>
            <h3>{copy.valueTitle}</h3>
            <p><strong>{copy.free}:</strong> {copy.freeValue}</p>
            <p><strong>{copy.paid}:</strong> {copy.paidValue}</p>
            <p>{copy.limit}</p>
          </div>
        </div>
        <div className={styles.includedCard}>
          <div className={styles.priceRow}><strong>{edition.product.price}</strong><span>{copy.once}</span></div>
          <ul>
            {copy.includes.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <EditionCheckoutButton locale={locale} source="edition-card" enabled={SITE_CAPABILITIES.tripEditionCheckout} className={styles.purchaseButton}>
            {copy.buy}
          </EditionCheckoutButton>
          <p>{copy.delivery}</p>
          <p>{copy.refund}</p>
        </div>
      </section>

      <section className={styles.sources}>
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>{pdf.labels.source}</p>
          <h2>{pdf.pages[9]}</h2>
          <p>{pdf.review}</p>
        </div>
        <ol>
          {edition.sources.map((source, index) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{pdf.sourceNames[index]}</a><span>{pdf.labels.checked} {source.checkedAt}</span></li>)}
        </ol>
      </section>
    </div>
  );
}
