"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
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
}: {
  items: HomeSearchItem[];
  placeholder: string;
  searchLabel: string;
  emptyLabel: string;
  popularLabel: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    if (!needle) return items.slice(0, 3);
    return items
      .filter((item) =>
        `${item.title} ${item.eyebrow} ${item.description} ${item.keywords}`
          .toLocaleLowerCase()
          .includes(needle),
      )
      .slice(0, 4);
  }, [items, query]);

  const showResults = focused || query.length > 0;

  return (
    <div className={styles.discovery}>
      <form
        className={styles.searchForm}
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (results[0]) router.push(results[0].href);
        }}
      >
        <Icon name="search" size={21} />
        <label className="sr-only" htmlFor="home-lens-search">
          {searchLabel}
        </label>
        <input
          id="home-lens-search"
          role="combobox"
          value={query}
          placeholder={placeholder}
          autoComplete="off"
          aria-autocomplete="list"
          aria-controls="home-lens-results"
          aria-expanded={showResults}
          onFocus={() => setFocused(true)}
          onBlur={() => window.setTimeout(() => setFocused(false), 120)}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit" aria-label={searchLabel}>
          <Icon name="arrow" size={18} />
        </button>
      </form>

      {showResults ? (
        <div id="home-lens-results" className={styles.searchResults} role="listbox">
          <p>{query ? searchLabel : popularLabel}</p>
          {results.length ? (
            results.map((item) => (
              <Link key={`${item.eyebrow}-${item.title}`} href={item.href} role="option">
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
