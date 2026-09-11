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
import styles from "./KoreaLensPilot.module.css";

const connectionLabel: Record<LensConnectionType, string> = {
  exact: "Screen-confirmed place",
  "cultural-context": "Understand the story here",
  "editorial-pairing": "Chosen for your day",
};

function emitLensEvent(lens: KoreaLensRecord, name: AnalyticsEventName, detail: Record<string, string>) {
  emitAnalyticsEvent(name, { lens_slug: lens.slug, ...detail });
}

function lensSaveId(lens: KoreaLensRecord, choiceId: LensChoice["id"]) {
  return `lens:${lens.slug}:${choiceId}`;
}

function LensSaveButton({ lens, choice, quiet = false }: { lens: KoreaLensRecord; choice: LensChoice; quiet?: boolean }) {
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
      <span>{saved ? "Saved to My Lens" : `Save ${choice.label}${choice.label.endsWith("Lens") ? "" : " Lens"}`}</span>
    </button>
  );
}

function TrustStrip({ lens }: { lens: KoreaLensRecord }) {
  const isDraft = lens.status === "draft";
  const items = [
    { label: "Story", value: "Light spoilers", tone: "orange" },
    {
      label: isDraft ? "Status" : "Facts",
      value: isDraft
        ? "Editorial draft"
        : `Checked ${new Date(`${lens.lastEditorialReview}T00:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })}`,
      tone: "teal",
    },
    { label: "Field visit", value: lens.fieldChecked ? "Completed" : "Not yet", tone: "cream" },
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

function ExperienceCard({ lens, experience, index }: { lens: KoreaLensRecord; experience: LensExperience; index: number }) {
  const place = placeForLens(lens, experience.placeSlug);
  const primarySource = evidenceForLens(lens, experience.evidenceIds[0]);
  const hasImage = Boolean(experience.imageSlug);

  return (
    <article
      className={`${styles.experienceCard} ${hasImage ? "" : styles.experienceCardTextOnly}`}
      data-reveal
    >
      <div className={styles.experienceMain}>
        <div className={styles.experienceMeta}>
          <span className={`${styles.connectionBadge} ${styles[`connection_${experience.connectionType}`]}`}>
            {connectionLabel[experience.connectionType]}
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
            <span className={styles.microLabel}>FROM THE SCREEN</span>
            <p>{experience.screenContext}</p>
          </div>
          <div className={styles.decisionBox}>
            <span className={styles.microLabel}>FOR YOUR DAY</span>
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
            <span>Open practical details</span>
            <Icon name="chevron" size={16} />
          </summary>
          <div className={styles.practicalBody}>
            <dl>
              <div><dt>Address</dt><dd>{place.officialAddress}</dd></div>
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
              onClick={() => emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensSourceOpened, { experience: experience.id })}
            >
              {primarySource.sourceTier === "C" ? "Open working place record" : "Check supporting source"} <Icon name="external" size={14} />
            </a>
          </div>
        </details>
      </div>

      {hasImage && experience.imageSlug ? (
        <div className={styles.experienceMedia}>
          <SourcedImage
            slug={experience.imageSlug}
            alt={`${place.name}, ${lens.presentation.placeLabel}`}
            ratio="aspect-[4/3] lg:aspect-[3/4]"
            sizes="(min-width: 1024px) 270px, 100vw"
            unoptimized
          />
        </div>
      ) : null}
    </article>
  );
}

function TripCut({ lens, choice }: { lens: KoreaLensRecord; choice: LensChoice }) {
  return (
    <section id="trip-cut" className={styles.tripCut} data-reveal>
      <div className={styles.tripCutIntro}>
        <p className={styles.eyebrowLight}>YOUR FREE TRIP CUT</p>
        <h2>{lens.presentation.tripCutTitle}</h2>
        <p>{lens.presentation.tripCutIntro}</p>
        <div className={styles.durationBadge}>{choice.durationLabel} · {choice.label}</div>
      </div>

      <ol className={styles.timeline}>
        {lens.tripCuts[choice.id].map((stop, index) => (
          <li key={`${choice.id}-${stop.title}`}>
            <span className={styles.timelineIndex}>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p>{stop.timeLabel}{stop.optional ? " · Optional" : ""}</p>
              <h3>{stop.title}</h3>
              <span>{stop.note}</span>
            </div>
          </li>
        ))}
      </ol>
      <div className={styles.tripSave}><LensSaveButton lens={lens} choice={choice} quiet /></div>
    </section>
  );
}

function MomentsThatStay({ lens }: { lens: KoreaLensRecord }) {
  return (
    <section className={styles.momentsSection} aria-labelledby="moments-title">
      <div className={styles.sectionHeading} data-reveal>
        <div>
          <p className={styles.eyebrow}>MOMENTS THAT STAY WITH YOU</p>
          <h2 id="moments-title">The screen memory behind the choice.</h2>
        </div>
        <p>Each moment separates what the work makes you feel from what a traveler can responsibly experience.</p>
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

function KoreaBehindTheScene({ lens }: { lens: KoreaLensRecord }) {
  return (
    <section className={styles.travelActions} aria-labelledby="behind-scene-title">
      <div className={styles.sectionHeading} data-reveal>
        <div>
          <p className={styles.eyebrow}>KOREA BEHIND THE SCENE</p>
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

export function KoreaLensPilot({ locale, lens }: { locale: Locale; lens: KoreaLensRecord }) {
  const landingRef = useRef<HTMLElement>(null);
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
    <article ref={landingRef} className={`${styles.landing} korea-lens-landing`}>
      <nav className={styles.lensNav} aria-label="Korea Lens navigation">
        <Link href={l(locale, "/")} className={styles.wordmark}>
          <span className={styles.logoK}>K</span><span className={styles.logoSpot}>SPOT</span>
          <small>KOREA LENS</small>
        </Link>
        <div className={styles.navLinks}>
          <a href="#choose-lens">Choose your Lens</a>
          <a href="#reality-check">How we checked</a>
          <Link href={l(locale, "/saved")}><Icon name="heart" size={16} /> Saved</Link>
        </div>
      </nav>

      <main>
        <section className={styles.hero}>
          <header className={styles.heroCopy}>
            <p className={styles.eyebrow}>{lens.presentation.editionLabel}</p>
            <h1>{lens.title.split(" — ")[0]}</h1>
            <h2>{lens.presentation.proposition}</h2>
            <p className={styles.heroDek}>{lens.presentation.heroIntro}</p>
            {lens.status === "draft" ? (
              <p className={styles.draftNotice}>Editorial preview · filming sources and live access still require review</p>
            ) : null}
            <TrustStrip lens={lens} />
          </header>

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
            <div className={styles.choiceGrid}>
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
                <span>YOUR LENS · {choice.durationLabel}</span>
                <strong>{choice.routeSummary}</strong>
              </div>
              <LensSaveButton lens={lens} choice={choice} />
            </div>
          </section>

          <a className={styles.scrollCue} href="#understand">
            <span>FOLLOW THE LENS</span>
            <strong>Meaning → places → one real day</strong>
            <Icon name="chevron" size={16} />
          </a>
        </section>

        <section className={styles.promiseStrip} aria-label="How Korea Lens works" data-reveal>
          <div><span>01</span><p>WATCHED IT</p><strong>Begin with the title you loved.</strong></div>
          <div><span>02</span><p>UNDERSTAND IT</p><strong>See the Korea behind the frame.</strong></div>
          <div><span>03</span><p>EXPERIENCE IT</p><strong>Choose what belongs in your day.</strong></div>
        </section>

        <div className={styles.contentWrap}>
          <section id="understand" className={styles.lensStatement} data-reveal>
            <div>
              <p className={styles.eyebrow}>THE KOREA IT SHOWED</p>
              <h2>{lens.presentation.thesisTitle}</h2>
            </div>
            <div className={styles.statementCopy}>
              {lens.lensThesis.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <a href="#places">{lens.presentation.thesisCta} <Icon name="arrow" size={17} /></a>
            </div>
          </section>

          <MomentsThatStay lens={lens} />
          <KoreaBehindTheScene lens={lens} />

          <section id="places" className={styles.placesSection}>
            <div className={styles.sectionHeading} data-reveal>
              <div>
                <p className={styles.eyebrow}>{choice.label.toUpperCase()} · SELECTED</p>
                <h2>{lens.presentation.experienceTitle}</h2>
              </div>
              <p>{lens.presentation.experienceHelp}</p>
            </div>

            <div className={styles.experienceList}>
              {experiences.map((experience, index) => (
                <ExperienceCard key={`${choice.id}-${experience.id}`} lens={lens} experience={experience} index={index} />
              ))}
            </div>

            <div className={styles.mapSection} data-reveal>
              <button
                type="button"
                aria-expanded={mapOpen}
                onClick={() => setMapOpen((open) => {
                  const next = !open;
                  emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensMapToggled, {
                    choice: choice.id,
                    state: next ? "opened" : "closed",
                  });
                  return next;
                })}
              >
                <span><Icon name="pin" size={18} /> See this Lens on the map</span>
                <span>{experiences.length} {experiences.length === 1 ? "place" : "places"} <Icon name="chevron" size={15} /></span>
              </button>
              {mapOpen ? (
                <div className={styles.mapCanvas}>
                  <LeafletMap markers={markers} polyline={markers.length > 1} height="h-[360px]" />
                  <p>Use this for orientation, then confirm live navigation before you leave.</p>
                </div>
              ) : null}
            </div>
          </section>

          <TripCut lens={lens} choice={choice} />
          <AdPlacement />

          <section id="reality-check" className={styles.realityCheck} data-reveal>
            <div className={styles.realityIntro}>
              <p className={styles.eyebrowLight}>REALITY CHECK</p>
              <h2>{lens.presentation.realityTitle}</h2>
              <p>{lens.presentation.realityIntro}</p>
              <span>{lens.status === "draft" ? "EDITORIAL DRAFT · SOURCE CHECK REQUIRED" : lens.fieldChecked ? "FIELD CHECKED" : "NO ON-SITE VISIT YET"}</span>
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

          <section className={styles.nextStory} data-reveal>
            <p className={styles.eyebrow}>KEEP YOUR KOREA MOVING</p>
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
            data-reveal
            onToggle={(event) => {
              emitLensEvent(lens, ANALYTICS_EVENTS.koreaLensSourcesToggled, {
                state: event.currentTarget.open ? "opened" : "closed",
              });
            }}
          >
            <summary>{lens.status === "draft" ? "Working evidence" : "Editorial evidence"} · {lens.sources.length} sources <Icon name="chevron" size={15} /></summary>
            <ul>
              {lens.sources.map((sourceId) => {
                const source = evidenceForLens(lens, sourceId);
                return (
                  <li key={source.id}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      <span>{source.sourceTier}</span>{source.publisher} — {source.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </details>
        </div>
      </main>

      <footer className={styles.lensFooter}>
        <div>
          <strong className={styles.footerMark}><span className={styles.logoK}>K</span><span className={styles.logoSpot}>SPOT</span></strong>
          <p>See Korea through what you watched.</p>
        </div>
        <p>Independent travel editorial. Titles identify the works discussed; no production stills are used.</p>
      </footer>
    </article>
  );
}
