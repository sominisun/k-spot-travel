import Link from "next/link";
import type { Show } from "@/lib/types";
import type { KoreaLensProfile } from "@/data/korea-lens-profiles";
import type { Locale } from "@/i18n/config";
import { l } from "@/i18n/config";
import { OTT_LABELS } from "@/lib/data";
import { SourcedImage } from "@/components/SourcedImage";
import styles from "./KoreaLensDetailHero.module.css";

export function KoreaLensDetailHero({
  locale,
  show,
  profile,
  secondaryImageSlug,
  showsLabel,
  whyVisitLabel,
}: {
  locale: Locale;
  show: Show;
  profile: KoreaLensProfile;
  secondaryImageSlug: string;
  showsLabel: string;
  whyVisitLabel: string;
}) {
  const note = locale === "ko" ? profile.note.ko : profile.note.en;
  const region = profile.regions[0]?.toUpperCase() ?? "KOREA";

  return (
    <>
      <nav className={styles.nav} aria-label="Korea Lens navigation">
        <Link href={l(locale, "/")} className={styles.wordmark}>
          <span className={styles.logoK}>K</span><span className={styles.logoSpot}>SPOT</span>
          <small>KOREA LENS</small>
        </Link>
        <Link href={l(locale, "/shows")}>{showsLabel} →</Link>
      </nav>

      <header className={styles.hero} data-tone={show.themeColor}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>KOREA THROUGH THE SCREEN · {region}</p>
          <h1>{show.title}</h1>
          <p className={styles.koreanTitle}>{show.koreanTitle}</p>
          <p className={styles.synopsis}>{show.synopsis}</p>
          <div className={styles.meta}>
            <span>{show.status === "trending" ? "TRENDING" : "EVERGREEN"}</span>
            {show.ott.map((service) => <span key={service}>{OTT_LABELS[service]}</span>)}
            <span>{show.years}</span>
          </div>
          <div className={styles.trustStrip}>
            <div><small>STORY</small><strong>Light spoilers</strong></div>
            <div><small>CONNECTION</small><strong>{profile.themes[0]}</strong></div>
            <div><small>PACE</small><strong>{profile.pace}</strong></div>
          </div>
        </div>

        <div className={styles.collage}>
          <div className={styles.paperBack} />
          <div className={styles.gridPaper} />
          <div className={styles.colorPaper} />
          <svg className={styles.svgMarks} viewBox="0 0 600 610" aria-hidden="true">
            <g className={styles.svgDots}>
              <circle cx="65" cy="112" r="5"/><circle cx="86" cy="99" r="2.5"/><circle cx="105" cy="119" r="3.6"/>
              <circle cx="518" cy="487" r="4.5"/><circle cx="540" cy="475" r="2.8"/><circle cx="555" cy="497" r="5.2"/>
            </g>
          </svg>
          <div className={styles.mainPhoto}>
            <span className={styles.tape} />
            <SourcedImage slug={profile.imageSlug} alt={`${show.title} Korea Lens`} ratio="aspect-[4/3]" priority sizes="(min-width: 1000px) 44vw, 90vw" />
          </div>
          <div className={styles.secondaryPhoto}>
            <span className={styles.corner} />
            <SourcedImage slug={secondaryImageSlug} alt={`${show.title} travel context`} ratio="aspect-[4/3]" sizes="(min-width: 1000px) 20vw, 44vw" />
          </div>
          <div className={styles.note}><span>KOREA LENS / {region}</span><strong>{note}</strong></div>
          <div className={styles.stamp}><span>K-SPOT JOURNEY</span><strong>{region}</strong><small>SCREEN TO PLACE</small></div>
        </div>
      </header>

      <section className={styles.why}>
        <p>{whyVisitLabel}</p>
        <strong>{show.whyVisit}</strong>
      </section>
    </>
  );
}
