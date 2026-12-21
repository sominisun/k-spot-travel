"use client";
import { taiwanCopy } from "@/i18n/traditional";

import Link from "next/link";
import { WishHeart } from "@/components/WishHeart";
import { LENS_FLOW } from "@/i18n/lens-flow";
import { useMemo, useState } from "react";
import { l, type Locale } from "@/i18n/config";
import { LeafletMap } from "@/components/LeafletMap";

export interface MapSpot {
  slug: string;
  name: string;
  area: string;
  lat: number;
  lng: number;
  approx?: boolean;
  shows: string[];
}

export function MapExplorer({
  locale,
  initialShow,
  spots,
  shows,
  allLabel,
  filterLabel,
}: {
  locale: Locale;
  initialShow: string;
  spots: MapSpot[];
  shows: { slug: string; title: string }[];
  allLabel: string;
  filterLabel: string;
}) {
  const [filter, setFilter] = useState<string>(initialShow);
  const [scope, setScope] = useState<"korea" | "overseas">("korea");
  const scopeCopy = {
    en: { korea: "Korea", overseas: "Overseas scenes" },
    ko: { korea: "한국", overseas: "해외 촬영지" },
    ja: { korea: "韓国", overseas: "海外ロケ地" },
    zh: { korea: "韩国", overseas: "海外取景地" }, "zh-hant": taiwanCopy({ korea: "韩国", overseas: "海外取景地" }),
    es: { korea: "Corea", overseas: "Escenas internacionales" },
  }[locale];

  const scoped = useMemo(
    () => spots.filter((spot) => {
      const inKorea = spot.lat >= 32 && spot.lat <= 40 && spot.lng >= 123 && spot.lng <= 133;
      return scope === "korea" ? inKorea : !inKorea;
    }),
    [scope, spots],
  );

  const filtered = useMemo(
    () => (filter ? scoped.filter((s) => s.shows.includes(filter)) : scoped),
    [filter, scoped],
  );

  const markers = filtered.map((s) => ({
    lat: s.lat,
    lng: s.lng,
    label: s.name,
    sub: s.area,
    href: l(locale, `/spots/${s.slug}`),
    approx: s.approx,
  }));

  function changeFilter(value: string) {
    setFilter(value);
    const url = new URL(window.location.href);
    if (value) url.searchParams.set("show", value); else url.searchParams.delete("show");
    window.history.replaceState(window.history.state, "", url);
  }
  return (
    <div className="mt-6">
      <div className="mb-4 flex flex-wrap gap-2" aria-label="Map region">
        {(["korea", "overseas"] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={scope === value}
            onClick={() => { setScope(value); changeFilter(""); }}
            className={`min-h-11 rounded-[6px] border px-4 text-[13px] font-bold ${scope === value ? "border-indigo bg-indigo text-white" : "border-line bg-paper text-ink-soft hover:border-indigo hover:text-indigo"}`}
          >
            {scopeCopy[value]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor="map-show-filter" className="text-[13px] font-semibold text-ink-faint">{filterLabel}:</label>
        <select id="map-show-filter"
          value={filter}
          onChange={(e) => changeFilter(e.target.value)}
          className="min-h-11 rounded-[8px] border border-line bg-paper px-3 py-2 text-[13px] font-semibold outline-none focus:border-indigo"
        >
          <option value="">
            {allLabel} ({scoped.length})
          </option>
          {shows.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
      </div>
      <p className="my-4"><Link href={l(locale, "/saved")} className="inline-flex min-h-11 items-center font-bold text-indigo">{LENS_FLOW[locale].saved} →</Link></p>
      {filtered.length === 0 && <p role="status">{LENS_FLOW[locale].empty}</p>}

      <LeafletMap
        markers={markers}
        height="h-[560px]"
        className="mt-4 mb-5"
      />
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">{filtered.map((spot) => <li key={spot.slug} className="flex items-center justify-between gap-3 rounded-[8px] border border-line p-3"><Link href={l(locale, `/spots/${spot.slug}`)} className="min-w-0 font-bold text-ink">{spot.name}<span className="block text-sm font-normal text-ink-soft">{spot.area}</span></Link><WishHeart id={`spot:${spot.slug}`} label={spot.name} /></li>)}</ul>
    </div>
  );
}
