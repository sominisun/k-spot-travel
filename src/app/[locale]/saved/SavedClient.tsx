"use client";

import { savedTitleSelection } from "@/lib/lens-links";
import { LENS_FLOW } from "@/i18n/lens-flow";
import { ANALYTICS_EVENTS, emitAnalyticsEvent } from "@/lib/analytics-events";

import Link from "next/link";
import { useEffect, useState } from "react";
import { l, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict";
import { WISH_EVENT, wishList } from "@/lib/client-store";
import { WishHeart } from "@/components/WishHeart";

export interface SavedItem {
  id: string;
  title: string;
  sub: string;
  href: string;
  showSlugs?: string[];
}

export function SavedClient({
  locale,
  dict,
  catalog,
  eligibleTitles,
}: {
  locale: Locale;
  dict: Dict;
  catalog: SavedItem[];
  eligibleTitles: string[];
}) {
  const [chosen, setChosen] = useState<string[]>([]);
  const [ids, setIds] = useState<string[] | null>(null);

  useEffect(() => {
    const sync = () => setIds(wishList());
    sync();
    window.addEventListener(WISH_EVENT, sync);
    return () => window.removeEventListener(WISH_EVENT, sync);
  }, []);

  const items = catalog.filter((c) => ids?.includes(c.id));

  const available = savedTitleSelection(items, eligibleTitles);
  const selected = chosen.filter((slug) => available.includes(slug));
  const copy = LENS_FLOW[locale];

  if (ids === null) return <p className="mt-6" role="status">{copy.loading}</p>;

  if (items.length === 0) {
    return (
      <div className="mt-8 rounded-[8px] border border-line bg-band p-8 text-center">
        <p className="text-ink-soft">{dict.saved.empty}</p>
        <Link
          href={l(locale, "/shows")}
          className="mt-4 inline-block rounded-[8px] bg-indigo px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-deep"
        >
          {dict.nav.shows} →
        </Link>
      </div>
    );
  }

  return (
    <>
    {available.length > 0 && <section className="mt-6 rounded-[8px] border border-line p-5" aria-labelledby="saved-planner-title">
      <h2 id="saved-planner-title" className="font-display text-xl font-bold">{copy.planner}</h2>
      <p className="mt-2 text-sm text-ink-soft">{copy.hint}</p>
      <fieldset className="my-4 flex flex-wrap gap-2"><legend className="mb-2 text-sm">{copy.choose}</legend>{available.map((slug) => {
        const title = catalog.find((item) => item.id.startsWith(`lens:${slug}:`))?.title.split(" — ")[0] ?? slug;
        return <label key={slug} className="flex min-h-11 items-center gap-2 rounded-[6px] border border-line px-3 text-sm"><input type="checkbox" checked={selected.includes(slug)} disabled={!selected.includes(slug) && selected.length >= 5} onChange={(event) => setChosen(event.target.checked ? [...selected, slug] : selected.filter((item) => item !== slug))} />{title}</label>;
      })}</fieldset>
      {selected.length > 0 && <Link href={l(locale, `/planner?shows=${selected.join(",")}`)} className="inline-flex min-h-11 items-center rounded-[8px] bg-indigo px-4 font-bold text-white" onClick={() => emitAnalyticsEvent(ANALYTICS_EVENTS.koreaLensNextActionOpened, { destination: "planner", source: "saved", selected_count: String(selected.length) })}>{copy.planner} ({selected.length}) →</Link>}
    </section>}
    <ul className="saved-field-list mt-6">
      {items.map((item) => (
        <li
          key={item.id}
          className="saved-field-card"
        >
          <Link href={l(locale, item.href)} className="min-w-0">
            <span>{item.id.split(":", 1)[0].toUpperCase()}</span>
            <p className="font-display font-bold hover:text-indigo">{item.title}</p>
            <small>{item.sub}</small>
          </Link>
          <WishHeart id={item.id} label={item.title} />
        </li>
      ))}
    </ul>
    </>
  );
}
