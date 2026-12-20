"use client";
import Link from "next/link";
import { useState } from "react";
import type { KoreaLensRecord, LensChoice } from "@/data/korea-lens";
import { l, type Locale } from "@/i18n/config";
import { LENS_ROUTE_COPY } from "@/i18n/lens-route";
import { oldSeoulChoiceMatch } from "@/lib/lens-route";
import { ANALYTICS_EVENTS, emitAnalyticsEvent } from "@/lib/analytics-events";
import s from "./KoreaLensPilot.module.css";

export function LensEditionMatch({ lens, choice, locale }: { lens: KoreaLensRecord; choice: LensChoice; locale: Locale }) {
  const [fullDay, setFullDay] = useState(false);
  const match = oldSeoulChoiceMatch(lens, choice);
  const copy = LENS_ROUTE_COPY[locale];
  if (!match) return null;
  return <aside className={s.editionMatch} data-lens-section="edition-match">
    <h3>{copy.editionTitle}</h3><p>{copy.editionHelp} <strong>{match.name}</strong>.</p>
    <label><input type="checkbox" checked={fullDay} onChange={(event) => setFullDay(event.target.checked)} />{copy.editionAsk}</label>
    {fullDay && <div><p>{copy.editionScope}</p><p>{copy.editionValue}</p><Link href={l(locale, "/editions/old-seoul-on-screen")} onClick={() => emitAnalyticsEvent(ANALYTICS_EVENTS.koreaLensNextActionOpened, { lens_slug: lens.slug, choice: choice.id, destination: "old-seoul-on-screen", context: "matched-full-day", matched_place: match.slug })}>{copy.editionCta} ↗</Link></div>}
  </aside>;
}
