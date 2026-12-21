"use client";
import Link from "next/link";
import { l } from "@/i18n/config";
import { LENS_FLOW } from "@/i18n/lens-flow";
import { useMemo } from "react";
import type { KoreaLensRecord, LensChoice } from "@/data/korea-lens";
import type { Locale } from "@/i18n/config";
import { getLensRouteCopy } from "@/i18n/lens-route";
import { lensRouteStops } from "@/lib/lens-route";
import { useLensNavigation } from "@/lib/use-lens-navigation";
import { ANALYTICS_EVENTS, emitAnalyticsEvent } from "@/lib/analytics-events";
import { lensRestaurantSlug } from "@/lib/lens-links";
import { restaurantReview } from "@/data/restaurant-review";
import { getSpot } from "@/lib/data";
import { LeafletMap } from "./LeafletMap";
import s from "./KoreaLensPilot.module.css";

export function LensRouteMap({ lens, choice, locale }: { lens: KoreaLensRecord; choice: LensChoice; locale: Locale }) {
  const copy = getLensRouteCopy(locale, lens.visitScope);
  const navigation = useLensNavigation(lens.slug);
  const optional = navigation.params.get("extras") === "1";
  const all = useMemo(() => lensRouteStops(lens, choice), [lens, choice]);
  const primary = all.filter((stop) => !stop.experience.isOptional);
  const stops = useMemo(() => all.filter((stop) => optional || !stop.experience.isOptional), [all, optional]);
  const active = Math.max(0, stops.findIndex((stop) => stop.place.slug === navigation.params.get("pin")));
  const markers = useMemo(() => stops.map((stop, index) => ({ lat: stop.lat, lng: stop.lng, label: stop.place.name,
    sub: stop.experience.isOptional ? copy.separate : stop.experience.contextLabel, num: index+1,
    approx: stop.place.coordinateType === "approximate", optional: stop.experience.isOptional,
  })), [stops, copy]);
  function select(index: number) {
    navigation.update({ lens: choice.id, pin: stops[index].place.slug, extras: optional ? "1" : undefined });
    emitAnalyticsEvent(ANALYTICS_EVENTS.koreaLensMapStopSelected, { lens_slug: lens.slug, choice: choice.id, place: stops[index].place.slug });
  }
  return <div className={s.routeMapPanel}>
    <div className={s.routeMapHeading}><h3>{copy.places}</h3>{all.some((stop) => stop.experience.isOptional) && <label><input type="checkbox" checked={optional} onChange={(event) => {
      navigation.update({ lens: choice.id, extras: event.target.checked ? "1" : undefined });
      emitAnalyticsEvent(ANALYTICS_EVENTS.koreaLensMapToggled, { lens_slug: lens.slug, choice: choice.id, state: event.target.checked ? "optional-shown" : "optional-hidden" });
    }} />{copy.optional}</label>}</div>
    {markers.length > 0 ? <LeafletMap markers={markers} polyline={primary.length > 1} activeMarker={active} onMarkerSelect={select}
      height={s.routeMapHeight} approximateLabel={copy.approximate} failureLabel={copy.mapFailure}
      exploreLabel={copy.explore} doneLabel={copy.done}
      ariaLabel={`${copy.map} · ${choice.label}`} /> : <p>{copy.missing}</p>}
    <p className={s.routeLegend}>{primary.length === 1 ? copy.single : copy.legend}</p>
    <ol className={s.routePlaceList}>{stops.map((stop, index) => {
      const restaurantSlug = lensRestaurantSlug(stop.place.slug);
      const restaurant = restaurantSlug ? restaurantReview(restaurantSlug, locale) : undefined;
      return <li key={stop.place.slug} data-route-place={stop.place.slug} data-route-optional={stop.experience.isOptional}>
      <button type="button" onClick={() => select(index)} aria-pressed={active === index} aria-label={`${copy.select}: ${stop.place.name}`}><span>{index+1}</span><strong>{stop.place.name}</strong>{stop.experience.isOptional && <small>{copy.separate}</small>}</button>
      {restaurantSlug ? <Link href={l(locale, `/food/${restaurantSlug}`)}>{LENS_FLOW[locale].place} →</Link> : getSpot(stop.place.slug) ? (
        <Link href={l(locale, `/spots/${stop.place.slug}`)}>{LENS_FLOW[locale].place} →</Link>
      ) : null}
      <a href={`https://map.naver.com/p/search/${encodeURIComponent(restaurant?.mapQuery || stop.place.navigationQuery || stop.place.koreanName || stop.place.name)}`} target="_blank" rel="noopener noreferrer" onClick={() => {
        navigation.update({ lens: choice.id, pin: stop.place.slug, extras: optional ? "1" : undefined });
        emitAnalyticsEvent(ANALYTICS_EVENTS.koreaLensNavigationOpened, { lens_slug: lens.slug, choice: choice.id, place: stop.place.slug, provider: "naver" });
      }}>{copy.navigation} ↗</a>
    </li>; })}</ol>
    <p className={s.routeLegend}>{copy.navigationHelp}</p>
  </div>;
}
