"use client";

import { useSyncExternalStore } from "react";
import { oldSeoulEdition as edition } from "@/data/old-seoul-edition";
import { EDITION_ROUTE_COPY } from "@/data/edition-route-copy";
import { EDITION_OPERATIONS } from "@/data/edition-operations-copy";
import transit from "@/data/transit-lines.json";
import type { Locale } from "@/i18n/config";
import styles from "./EditionPlanBMap.module.css";

type Pin = { index: number; label: string; x: number; y: number };
export type EditionMapDrawing = {
  roads: string[];
  water: string[];
  routes: { id: string; path: string; latePath: string }[];
  pins: Pin[];
  museum: { x: number; y: number };
};

const CHOICE_EVENT = "ks2:edition-plan-b";

function readChoice() {
  const choices = new URLSearchParams(window.location.search).getAll("plan_b");
  const choice = choices.length === 1 ? choices[0] : undefined;
  return edition.alternatives.some((item) => item.id === choice) ? choice! : "rain";
}

function subscribeChoice(callback: () => void) {
  window.addEventListener(CHOICE_EVENT, callback);
  window.addEventListener("popstate", callback);
  window.addEventListener("pageshow", callback);
  return () => {
    window.removeEventListener(CHOICE_EVENT, callback);
    window.removeEventListener("popstate", callback);
    window.removeEventListener("pageshow", callback);
  };
}

function setChoice(choice: string) {
  const url = new URL(window.location.href);
  url.searchParams.set("plan_b", choice);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(CHOICE_EVENT));
}

export function EditionPlanBMap({ drawing, initialChoice, locale }: { drawing: EditionMapDrawing; initialChoice: string; locale: Locale }) {
  const choice = useSyncExternalStore(subscribeChoice, readChoice, () => initialChoice);
  const plan = edition.alternatives.find((item) => item.id === choice)!;
  const copy = EDITION_ROUTE_COPY[locale];
  const operations = EDITION_OPERATIONS[locale];
  const startLabel = choice === "rain" ? operations.labels[2] : choice === "late" ? operations.labels[3] : copy.keep;
  const colors: Record<string, string> = { line1: transit.lines["1"].color, line3: transit.lines["3"].color, walk: "#087c83" };
  const handoff = plan.handoff;
  const startPoint = handoff.startPin === "M" ? drawing.museum : drawing.pins.find((pin) => String(pin.index + 1).padStart(2, "0") === handoff.startPin);
  const endPoint = drawing.pins.find((pin) => String(pin.index + 1).padStart(2, "0") === handoff.endPin)!;
  return (
    <div id="day-plan-b" className={styles.root}>
      <h2>{copy.planTitle}</h2>
      <p className={styles.mapNote}>{copy.planIntro}</p>
      <div className={styles.choices} role="group" aria-label={copy.planGroup}>
        {edition.alternatives.map((item) => <button key={item.id} type="button" aria-pressed={choice === item.id} onClick={() => setChoice(item.id)}>{copy.planLabels[item.id]}</button>)}
      </div>
      <div className={styles.layout}>
        <div>
          <svg viewBox="0 0 640 400" role="img" aria-label={`${copy.planLabels[choice]}. ${copy.skip}: ${copy.planSkips[choice]}. ${startLabel}: ${copy.planStarts[choice]}. ${choice === "tired" ? copy.planFinish : copy.rejoin}: ${copy.planEnds[choice]}. ${copy.mapDisclaimer}`}>
            <rect width="640" height="400" fill="#f4f6f3" />
            <g fill="none" stroke="#fff" strokeWidth="3">{drawing.roads.map((path, i) => <path key={i} d={path} />)}</g>
            <g fill="none" stroke="#82c6d8" strokeWidth="4">{drawing.water.map((path, i) => <path key={i} d={path} />)}</g>
            {drawing.routes.filter((route) => choice !== "tired" || route.id !== "walk").map((route) => <path key={route.id} d={choice === "late" && route.id === "line1" ? route.latePath : route.path} fill="none" stroke={colors[route.id]} strokeWidth="5" strokeDasharray={route.id === "walk" ? "7 5" : undefined} />)}
            {drawing.pins.map((pin) => {
              const skipped = plan.map.skippedStops.includes(pin.index);
              const displaced = choice === "rain" && pin.index === 1;
              return <g key={pin.index}>
                {displaced && <path d={`M${pin.x},${pin.y}l65,40`} fill="none" stroke="#607485" strokeWidth="1.5" />}
                <g transform={`translate(${pin.x + (displaced ? 65 : 0)},${pin.y + (displaced ? 40 : 0)})`}>
                <rect x="-22" y="-22" width="44" height="44" rx="6" fill={skipped ? "white" : "#17243d"} stroke={skipped ? "#607485" : "white"} strokeWidth="2" />
                <text textAnchor="middle" y="8" fontSize="25" fontWeight="700" fill={skipped ? "#607485" : "white"}>{String(pin.index + 1).padStart(2, "0")}</text>
                {skipped && <path d="M-25 25L25-25" stroke="#607485" strokeWidth="2" />}
                </g>
              </g>;
            })}
            {choice === "rain" && <g transform={`translate(${drawing.museum.x},${drawing.museum.y})`}><rect x="-22" y="-22" width="44" height="44" rx="6" fill="#17243d" /><text textAnchor="middle" y="8" fontSize="25" fontWeight="700" fill="white">M</text></g>}
            {startPoint && <g transform={`translate(${startPoint.x - 85},${startPoint.y - 55})`}>
              <rect width="170" height="26" rx="4" fill="#176482" />
              <text x="85" y="18" textAnchor="middle" fontSize="15" fontWeight="700" fill="white">{startLabel} · {handoff.startTime}</text>
            </g>}
            <g transform={`translate(${Math.min(endPoint.x - 85, 450)},${endPoint.y + 30})`}>
              <rect width="180" height="26" rx="4" fill="#176482" />
              <text x="90" y="18" textAnchor="middle" fontSize="15" fontWeight="700" fill="white">{choice === "tired" ? copy.planFinish : copy.rejoin} · {handoff.endTime}</text>
            </g>
            <text x="15" y="25" fontSize="14" fill="#17243d">N ↑</text>
          </svg>
          <p className={styles.legend}><span><i style={{ background: transit.lines["1"].color }} />{operations.labels[4]}</span><span><i style={{ background: transit.lines["3"].color }} />{operations.labels[5]}</span><span>{operations.labels[6]}</span></p>
          <p className={styles.mapNote}>{copy.mapStops}</p>
          <a className={styles.attribution} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors · ODbL</a>
        </div>
        <div className={styles.decision} aria-live="polite" aria-atomic="true">
          <h3>{copy.planTitles[choice]}</h3>
          <strong>{copy.planSummaries[choice]}</strong>
          <dl className={styles.handoff}>
            <div><dt>{copy.skip}</dt><dd>{copy.planSkips[choice]}</dd></div>
            <div><dt>{startLabel}</dt><dd>{copy.planStarts[choice]}</dd></div>
            <div><dt>{choice === "tired" ? copy.planFinish : copy.rejoin}</dt><dd>{copy.planEnds[choice]}</dd></div>
          </dl>
          <p>{copy.planChanges[choice]}</p>
          <p>{choice === "rain" ? operations.rainGuard : copy.planGuards[choice]}</p>
          {choice === "late" && <button type="button" className={styles.switchPlan} onClick={() => setChoice("rain")}>{copy.sundaySwitch}</button>}
          <a href={`https://map.naver.com/p/search/${encodeURIComponent(plan.query)}`} target="_blank" rel="noopener noreferrer">{copy.openPlan[choice]} ↗</a>
          <p className={styles.mapNote}>{copy.mapHelp}</p>
          {choice === "rain" && <a href={edition.navigation.museumApproachSource} target="_blank" rel="noopener noreferrer">{copy.museumHours} ↗</a>}
        </div>
      </div>
      <p className={styles.mapNote}>{copy.mapDisclaimer}</p>
    </div>
  );
}
