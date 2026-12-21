"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui";
import styles from "./HomeIA.module.css";

export interface HomeSearchItem {
  title: string;
  eyebrow: string;
  description: string;
  href: string;
  keywords: string;
}

export function HomeDiscovery({
  items,
  placeholder,
  searchLabel,
  emptyLabel,
  popularLabel,
  searchHref,
}: {
  items: HomeSearchItem[];
  placeholder: string;
  searchLabel: string;
  emptyLabel: string;
  popularLabel: string;
  searchHref: string;
}) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    const needle = query.trim().normalize("NFKC").toLocaleLowerCase();
    if (!needle) return items.slice(0, 3);
    return items
      .filter((item) =>
        needle.split(/\s+/).every((word) => `${item.title} ${item.eyebrow} ${item.description} ${item.keywords}`.normalize("NFKC").toLocaleLowerCase().includes(word)),
      )
      .slice(0, 4);
  }, [items, query]);

  const showResults = focused;

  return (
    <div className={styles.discovery} onFocus={(event) => { if (event.target instanceof HTMLInputElement) setFocused(true); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); setFocused(false); } }}>
      <form
        className={styles.searchForm}
        role="search"
        action={searchHref}
        method="get"
      >
        <Icon name="search" size={21} />
        <label className="sr-only" htmlFor="home-lens-search">
          {searchLabel}
        </label>
        <input
          id="home-lens-search"
          name="q"
          type="search"
          maxLength={120}
          value={query}
          placeholder={placeholder}
          autoComplete="off"
          aria-controls="home-lens-results"
          onChange={(event) => { setQuery(event.target.value); setFocused(true); }}
        />
        <button type="submit" aria-label={searchLabel}>
          <Icon name="arrow" size={18} />
        </button>
      </form>

      {showResults ? (
        <div id="home-lens-results" className={styles.searchResults}>
          <p role="status">{query ? searchLabel : popularLabel}</p>
          {results.length ? (
            results.map((item) => (
              <Link key={`${item.eyebrow}-${item.title}`} href={item.href}>
                <span>{item.eyebrow}</span>
                <strong>{item.title}</strong>
                <small>{item.description}</small>
                <Icon name="arrow" size={16} />
              </Link>
            ))
          ) : (
            <div className={styles.emptyResult}>{emptyLabel}</div>
          )}
        </div>
      ) : null}

      <div className={styles.quickLinks} aria-label={popularLabel}>
        <span>{popularLabel}</span>
        {items.slice(0, 3).map((item) => (
          <Link key={item.title} href={item.href}>
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
