"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { l, type Locale } from "@/i18n/config";
import { ADSENSE } from "@/lib/site";
import { isWished, toggleWish, WISH_EVENT } from "@/lib/client-store";
import { consentAccepted, subscribeToConsent } from "@/lib/consent";
import { ANALYTICS_EVENTS, emitAnalyticsEvent, type AnalyticsEventName } from "@/lib/analytics-events";
import {
  evidenceForLens,
  placeForLens,
  type KoreaLensRecord,
  type LensChoice,
  type LensConnectionType,
  type LensExperience,
} from "@/data/korea-lens";
import { AdSlot } from "@/components/AdSlot";
import { LeafletMap, type MapMarker } from "@/components/LeafletMap";
import { SourcedImage } from "@/components/SourcedImage";
import { Icon } from "@/components/ui";
import { imageOf } from "@/lib/data";
import { getKoreaLensUi, type KoreaLensUiCopy } from "@/i18n/korea-lens";
import styles from "./KoreaLensPilot.module.css";

function connectionLabel(copy: KoreaLensUiCopy, type: LensConnectionType) {
  return type === "exact" ? copy.connection.exact : type === "cultural-context" ? copy.connection.context : copy.connection.editorial;
}

function emitLensEvent(lens: KoreaLensRecord, name: AnalyticsEventName, detail: Record<string, string>) {
  emitAnalyticsEvent(name, { lens_slug: lens.slug, ...detail });
}

function lensSaveId(lens: KoreaLensRecord, choiceId: LensChoice["id"]) {
  return `lens:${lens.slug}:${choiceId}`;
}

function LensSaveButton({ lens, choice, copy, quiet = false }: { lens: KoreaLensRecord; choice: LensChoice; copy: KoreaLensUiCopy; quiet?: boolean }) {
  const id = lensSaveId(lens, choice.id);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(isWished(id));
    sync();
    window.addEventListener(WISH_EVENT, sync);
    return () => window.removeEventListener(WISH_EVENT, sync);
  }, [id]);

  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => {
        const next = toggleWish(id);
        setSaved(next);
        emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensSaved, { choice: choice.id, state: next ? "saved" : "removed" });
      }}
      className={`${styles.saveButton} ${quiet ? styles.saveButtonQuiet : ""} ${saved ? styles.saveButtonSaved : ""}`}
    >
      <Icon name="heart" size={17} />
      <span>{saved ? copy.saved : `${copy.save} ${choice.label}`}</span>
    </button>
  );
}

function TrustStrip({ lens, locale, copy }: { lens: KoreaLensRecord; locale: Locale; copy: KoreaLensUiCopy }) {
  const isDraft = lens.status === "draft";
  const items = [
    { label: copy.story, value: copy.lightSpoilers, tone: "orange" },
    {
      label: isDraft ? copy.status : copy.facts,
      value: isDraft
        ? copy.editorialDraft
        : `${copy.checked} ${new Date(`${lens.lastEditorialReview}T00:00:00Z`).toLocaleDateString(locale, { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })}`,
      tone: "teal",
    },
    { label: copy.fieldVisit, value: lens.fieldChecked ? copy.completed : copy.notYet, tone: "cream" },
  ];

  return (
    <div className={styles.trustStrip} aria-label="Content trust status">
      {items.map((item) => (
        <div key={item.label} className={`${styles.trustItem} ${styles[`trust_${item.tone}`]}`}>
          <span>{item.label}</span>
          <strong>{item.value}</strong>
        </div>
      ))}
    </div>
  );
}

function ChoiceCard({
  choice,
  selected,
  onSelect,
}: {
  choice: LensChoice;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`${styles.choiceCard} ${selected ? styles.choiceSelected : ""}`}
    >
      <span className={styles.choiceTopline}>
        <span>{choice.number} · {choice.label.toUpperCase()}</span>
        <span className={styles.choiceRadio} aria-hidden>
          {selected ? <Icon name="check" size={13} /> : null}
        </span>
      </span>
      <strong className={styles.choiceFeeling}>{choice.feeling}</strong>
      <span className={styles.choicePromise}>{choice.promise}</span>
      <span className={styles.choiceCue}>{choice.cue}</span>
    </button>
  );
}

function ExperienceCard({ lens, experience, index, copy }: { lens: KoreaLensRecord; experience: LensExperience; index: number; copy: KoreaLensUiCopy }) {
  const place = placeForLens(lens, experience.placeSlug);
  const primarySource = evidenceForLens(lens, experience.evidenceIds[0]);
  const imageSlug = experience.imageSlug && imageOf(experience.imageSlug)
    ? experience.imageSlug
    : imageOf(experience.placeSlug)
      ? experience.placeSlug
      : undefined;

  return (
    <article
      className={`${styles.experienceCard} ${imageSlug ? "" : styles.experienceCardTextOnly}`}
      data-reveal
    >
      <div className={styles.experienceMain}>
        <div className={styles.experienceMeta}>
          <span className={`${styles.connectionBadge} ${styles[`connection_${experience.connectionType}`]}`}>
            {connectionLabel(copy, experience.connectionType)}
          </span>
          <span>{experience.contextLabel}</span>
        </div>

        <div className={styles.placeHeading}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{place.name}</h3>
            <p>{place.koreanName} · {place.area}</p>
          </div>
        </div>

        <p className={styles.placeLead}>{experience.whyHere}</p>

        <div className={styles.decisionGrid}>
          <div>
            <span className={styles.microLabel}>{copy.fromScreen}</span>
            <p>{experience.screenContext}</p>
          </div>
          <div className={styles.decisionBox}>
            <span className={styles.microLabel}>{copy.forYourDay}</span>
            <p>{experience.travelerDecision}</p>
          </div>
        </div>

        <details
          className={styles.practical}
          onToggle={(event) => {
            if (event.currentTarget.open) {
              emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensPlaceExpanded, { experience: experience.id });
            }
          }}
        >
          <summary>
            <span>{copy.practical}</span>
            <Icon name="chevron" size={16} />
          </summary>
          <div className={styles.practicalBody}>
            <dl>
              <div><dt>{copy.address}</dt><dd>{place.officialAddress}</dd></div>
              {place.operationalFacts.map((fact) => (
                <div key={`${place.slug}-${fact.kind}`}>
                  <dt>{fact.label}</dt><dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <ul>
              {experience.visitDecisions.map((decision) => <li key={decision}>{decision}</li>)}
            </ul>
            <a
              href={primarySource.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensSourceOpened, {
                experience: experience.id,
                source: primarySource.id,
                context: "place-details",
              })}
            >
              {primarySource.sourceTier === "C" ? copy.workingPlaceRecord : copy.supportingSource} <Icon name="external" size={14} />
            </a>
          </div>
        </details>
      </div>

      {imageSlug ? (
        <div className={styles.experienceMedia}>
          <SourcedImage
            slug={imageSlug}
            alt={`${place.name}, ${lens.presentation.placeLabel}`}
            ratio="aspect-[4/3] lg:aspect-[3/4]"
            sizes="(min-width: 1024px) 270px, 100vw"
            unoptimized
            objectPosition={lens.presentation.mediaFocus.experiences[experience.id] ?? "50% 50%"}
          />
        </div>
      ) : null}
    </article>
  );
}

function TripCut({ lens, choice, copy }: { lens: KoreaLensRecord; choice: LensChoice; copy: KoreaLensUiCopy }) {
  return (
    <section id="trip-cut" className={styles.tripCut} data-lens-section="trip-cut" data-reveal>
      <div className={styles.tripCutIntro}>
        <p className={styles.eyebrowLight}>{copy.freeTripCut}</p>
        <h2>{lens.presentation.tripCutTitle}</h2>
        <p>{lens.presentation.tripCutIntro}</p>
        <div className={styles.durationBadge}>{choice.durationLabel} · {choice.label}</div>
      </div>

      <ol className={styles.timeline}>
        {lens.tripCuts[choice.id].map((stop, index) => (
          <li key={`${choice.id}-${stop.title}`}>
            <span className={styles.timelineIndex}>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p>{stop.timeLabel}{stop.optional ? ` · ${copy.optional}` : ""}</p>
              <h3>{stop.title}</h3>
              <span>{stop.note}</span>
            </div>
          </li>
        ))}
      </ol>
      <div className={styles.tripSave}><LensSaveButton lens={lens} choice={choice} copy={copy} quiet /></div>
    </section>
  );
}

function MomentsThatStay({ lens, copy }: { lens: KoreaLensRecord; copy: KoreaLensUiCopy }) {
  return (
    <section className={styles.momentsSection} data-lens-section="moments" aria-labelledby="moments-title">
      <div className={styles.sectionHeading} data-reveal>
        <div>
          <p className={styles.eyebrow}>{copy.momentsEyebrow}</p>
          <h2 id="moments-title">{copy.momentsTitle}</h2>
        </div>
        <p>{copy.momentsHelp}</p>
      </div>
      <div className={styles.momentGrid}>
        {lens.moments.map((moment, index) => (
          <article key={moment.title} data-reveal>
            <div><span>0{index + 1}</span><small>{moment.spoilerLabel}</small></div>
            <h3>{moment.title}</h3>
            <p>{moment.context}</p>
            <strong>{moment.whyItStays}</strong>
            <em>{moment.reality}</em>
          </article>
        ))}
      </div>
    </section>
  );
}

function KoreaBehindTheScene({ lens, copy }: { lens: KoreaLensRecord; copy: KoreaLensUiCopy }) {
  return (
    <section className={styles.travelActions} data-lens-section="actions" aria-labelledby="behind-scene-title">
      <div className={styles.sectionHeading} data-reveal>
        <div>
          <p className={styles.eyebrow}>{copy.behindEyebrow}</p>
          <h2 id="behind-scene-title">{lens.presentation.actionTitle}</h2>
        </div>
        <p>{lens.presentation.actionHelp}</p>
      </div>
      <div className={styles.actionGrid}>
        {lens.culturalActions.map((item, index) => (
          <article key={item.title} data-reveal>
            <span>0{index + 1}</span>
            <h3>{item.title}</h3>
            <p>{item.context}</p>
            <strong>{item.action}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function AdPlacement() {
  if (!ADSENSE.client || !ADSENSE.slotArticle) return null;
  return <AdSlot slot={ADSENSE.slotArticle} className={styles.liveAd} />;
}

export function KoreaLensPilot({
  locale,
  lens,
  displayTitle,
  alternateTitle,
}: {
  locale: Locale;
  lens: KoreaLensRecord;
  displayTitle: string;
  alternateTitle: string;
}) {
  const landingRef = useRef<HTMLElement>(null);
  const copy = getKoreaLensUi(locale);
  const analyticsEnabled = useSyncExternalStore(subscribeToConsent, consentAccepted, () => false);
  const [choiceId, setChoiceId] = useState<LensChoice["id"]>(lens.choices[0].id);
  const [mapOpen, setMapOpen] = useState(false);
  const choice = lens.choices.find((item) => item.id === choiceId) ?? lens.choices[0];
  const experiences = useMemo(
    () => lens.experiences.filter((item) => choice.experienceIds.includes(item.id)),
    [choice.experienceIds, lens.experiences],
  );

  const markers = useMemo<MapMarker[]>(
    () => experiences.flatMap((experience, index): MapMarker[] => {
      const place = placeForLens(lens, experience.placeSlug);
      if (place.lat == null || place.lng == null) return [];
      return [{
        lat: place.lat,
        lng: place.lng,
        label: place.name,
        sub: experience.badge,
        num: index + 1,
        approx: place.coordinateType === "approximate",
      }];
    }),
    [experiences, lens],
  );

  const selectChoice = (id: LensChoice["id"]) => {
    setChoiceId(id);
    setMapOpen(false);
    emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensChoiceSelected, { choice: id });
  };

  const toggleMap = () => {
    const next = !mapOpen;
    setMapOpen(next);
    emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensMapToggled, {
      choice: choice.id,
      state: next ? "opened" : "closed",
    });
  };

  useEffect(() => {
    if (!analyticsEnabled) return;
    const timer = window.setTimeout(() => emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensViewed, { locale }), 0);
    return () => window.clearTimeout(timer);
  }, [analyticsEnabled, lens, locale]);

  useEffect(() => {
    if (!analyticsEnabled) return;
    const tripCut = document.getElementById("trip-cut");
    if (!tripCut || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensTripCutViewed, { choice: choiceId });
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(tripCut);
    return () => observer.disconnect();
  }, [analyticsEnabled, choiceId, lens]);

  useEffect(() => {
    const root = landingRef.current;
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => { target.dataset.visible = "true"; });
      return;
    }

    targets.forEach((target) => { target.dataset.revealReady = "true"; });

    const revealVisible = () => {
      targets.forEach((target) => {
        if (target.dataset.visible === "true") return;
        const bounds = target.getBoundingClientRect();
        if (bounds.top < window.innerHeight * 0.9 && bounds.bottom > 0) {
          target.dataset.visible = "true";
        }
      });
    };

    let frame = 0;
    const queueReveal = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(revealVisible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.visible = "true";
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10%", threshold: 0.12 },
    );

    targets.forEach((target) => observer.observe(target));
    revealVisible();
    window.addEventListener("scroll", queueReveal, { passive: true });
    window.addEventListener("resize", queueReveal);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueReveal);
      window.removeEventListener("resize", queueReveal);
    };
  }, []);

  return (
    <article ref={landingRef} className={`${styles.landing} korea-lens-landing`} data-korea-lens-template="v1" data-lens-slug={lens.slug}>
      <section className={styles.hero} data-lens-section="hero">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{lens.presentation.editionLabel}</p>
            <h1>{displayTitle}</h1>
            {alternateTitle !== displayTitle ? <p className={styles.originalTitle}>{alternateTitle}</p> : null}
            <h2>{lens.presentation.proposition}</h2>
            <p className={styles.heroDek}>{lens.presentation.heroIntro}</p>
            {lens.status === "draft" ? (
              <p className={styles.draftNotice}>{copy.draftNotice}</p>
            ) : null}
            <TrustStrip lens={lens} locale={locale} copy={copy} />
          </div>

          <div className={styles.heroMedia}>
            <div className={styles.collagePaper} aria-hidden="true" />
            <div className={styles.collageNewsprint} aria-hidden="true">
              <span>{lens.presentation.fieldNote}</span>
              <strong>{lens.presentation.fieldNoteTitle.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</strong>
              <p>{lens.presentation.fieldNoteTags}</p>
            </div>
            <div className={styles.collageSunPaper} aria-hidden="true" />
            <div className={styles.collageWash} aria-hidden="true" />
            <div className={styles.heroPhotoMain}>
              <span className={styles.photoTape} aria-hidden="true" />
              <SourcedImage
                slug={lens.heroMediaId}
                alt={lens.presentation.heroAlt}
                ratio="aspect-[16/11]"
                sizes="(min-width: 1000px) 39vw, 82vw"
                priority
                unoptimized
                objectPosition={lens.presentation.mediaFocus.hero}
              />
            </div>
            {lens.secondaryMediaId ? <div className={styles.heroPhotoSecondary}>
              <span className={styles.photoCorner} aria-hidden="true" />
              <SourcedImage
                slug={lens.secondaryMediaId}
                alt={lens.presentation.secondaryAlt ?? lens.presentation.heroAlt}
                ratio="aspect-[4/3]"
                sizes="(min-width: 1000px) 20vw, 45vw"
                unoptimized
                objectPosition={lens.presentation.mediaFocus.secondary}
              />
            </div> : null}
            <div className={styles.collageNote}>
              <span>{lens.presentation.collageNote}</span>
              <strong>{lens.presentation.collageNoteTitle.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</strong>
              <small>{lens.presentation.collageNoteTags}</small>
            </div>
            <div className={styles.mediaFlagBottom}>{lens.presentation.mediaFlag}</div>
            <div className={styles.passportStampRound} aria-hidden="true">
              <span>K-SPOT JOURNEY</span>
              <strong>{lens.presentation.stampLabel}</strong>
              <small>{lens.lastEditorialReview}</small>
            </div>
            <div className={styles.passportStampAngle} aria-hidden="true">
              <span>{lens.presentation.stampRoute.split(" ").slice(0, 2).join(" ")}<br />{lens.presentation.stampRoute.split(" ").slice(2).join(" ")}</span>
              <small>{lens.presentation.editionLabel.split("·").at(-1)?.trim()}</small>
            </div>
          </div>

          <section id="choose-lens" className={styles.chooser} aria-labelledby="choice-title">
            <div className={styles.chooserHeading}>
              <p className={styles.eyebrowLight}>{lens.presentation.choiceEyebrow}</p>
              <h2 id="choice-title">{lens.presentation.choiceTitle}</h2>
              <p>{lens.presentation.choiceHelp}</p>
            </div>
            <div className={styles.choiceGrid} role="group" aria-labelledby="choice-title">
              {lens.choices.map((item) => (
                <ChoiceCard
                  key={item.id}
                  choice={item}
                  selected={item.id === choice.id}
                  onSelect={() => selectChoice(item.id)}
                />
              ))}
            </div>
            <div className={styles.selectedBar} aria-live="polite">
              <div>
                <span>{copy.yourLens} · {choice.durationLabel}</span>
                <strong>{choice.routeSummary}</strong>
              </div>
              <LensSaveButton lens={lens} choice={choice} copy={copy} />
            </div>
          </section>

          <a className={styles.scrollCue} href="#understand">
            <span>{copy.followLens}</span>
            <strong>{copy.followPath}</strong>
            <Icon name="chevron" size={16} />
          </a>
      </section>

        <section className={styles.promiseStrip} data-lens-section="promise" aria-label={copy.howItWorks} data-reveal>
          {copy.steps.map((step, index) => (
            <div key={step.label}><span>{String(index + 1).padStart(2, "0")}</span><p>{step.label}</p><strong>{step.text}</strong></div>
          ))}
        </section>

        <div className={styles.contentWrap}>
          <section id="understand" className={styles.lensStatement} data-lens-section="understand" data-reveal>
            <div>
              <p className={styles.eyebrow}>{copy.koreaShown}</p>
              <h2>{lens.presentation.thesisTitle}</h2>
            </div>
            <div className={styles.statementCopy}>
              {lens.lensThesis.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <a href="#places">{lens.presentation.thesisCta} <Icon name="arrow" size={17} /></a>
            </div>
          </section>

          <MomentsThatStay lens={lens} copy={copy} />
          <KoreaBehindTheScene lens={lens} copy={copy} />

          <section id="places" className={styles.placesSection} data-lens-section="places">
            <div className={styles.sectionHeading} data-reveal>
              <div>
                <p className={styles.eyebrow}>{choice.label.toUpperCase()} · {copy.selected}</p>
                <h2>{lens.presentation.experienceTitle}</h2>
              </div>
              <p>{lens.presentation.experienceHelp}</p>
            </div>

            <div className={styles.experienceList}>
              {experiences.map((experience, index) => (
                <ExperienceCard key={`${choice.id}-${experience.id}`} lens={lens} experience={experience} index={index} copy={copy} />
              ))}
            </div>

            <div className={styles.mapSection} data-reveal>
              <button
                type="button"
                aria-expanded={mapOpen}
                aria-controls={`${lens.slug}-lens-map`}
                onClick={toggleMap}
              >
                <span><Icon name="pin" size={18} /> {mapOpen ? copy.mapClose : copy.mapOpen}</span>
                <span>{experiences.length} {experiences.length === 1 ? copy.place : copy.places} <Icon name="chevron" size={15} /></span>
              </button>
              {mapOpen ? (
                <div id={`${lens.slug}-lens-map`} className={styles.mapCanvas}>
                  <LeafletMap
                    markers={markers}
                    polyline={markers.length > 1}
                    height="h-[360px]"
                    ariaLabel={`${displayTitle} · ${choice.label} · ${copy.mapRegion}`}
                  />
                  <p>{copy.mapHelp}</p>
                </div>
              ) : null}
            </div>
          </section>

          <TripCut lens={lens} choice={choice} copy={copy} />
          <AdPlacement />

          <section id="reality-check" className={styles.realityCheck} data-lens-section="reality" data-reveal>
            <div className={styles.realityIntro}>
              <p className={styles.eyebrowLight}>{copy.realityCheck}</p>
              <h2>{lens.presentation.realityTitle}</h2>
              <p>{lens.presentation.realityIntro}</p>
              <span>{lens.status === "draft" ? copy.draftState : lens.fieldChecked ? copy.fieldChecked : copy.noVisit}</span>
            </div>
            <div className={styles.checkList}>
              {lens.realityChecks.map((item) => (
                <div key={item.label}>
                  <p>{item.label}</p>
                  <strong className={styles[`state_${item.state}`]}>{item.status}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.nextStory} data-lens-section="next" data-reveal>
            <p className={styles.eyebrow}>{copy.keepMoving}</p>
            <h2>{lens.presentation.nextTitle}</h2>
            <div>
              {lens.presentation.nextLinks.map((item) => (
                <Link
                  key={item.href}
                  href={l(locale, item.href)}
                  onClick={() => emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensNextActionOpened, { destination: item.destination })}
                >
                  <span>{item.eyebrow}</span><strong>{item.label} <Icon name="arrow" size={18} /></strong>
                </Link>
              ))}
            </div>
          </section>

          <details
            className={styles.sources}
            data-lens-section="sources"
            data-reveal
            onToggle={(event) => {
              emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensSourcesToggled, {
                state: event.currentTarget.open ? "opened" : "closed",
              });
            }}
          >
            <summary>{lens.status === "draft" ? copy.workingEvidence : copy.editorialEvidence} · {lens.sources.length} {copy.sources} <Icon name="chevron" size={15} /></summary>
            <ul>
              {lens.sources.map((sourceId) => {
                const source = evidenceForLens(lens, sourceId);
                return (
                  <li key={source.id}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensSourceOpened, {
                        source: source.id,
                        context: "source-list",
                      })}
                    >
                      <span>{source.sourceTier}</span>{source.publisher} — {source.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </details>
      </div>
    </article>
  );
}
