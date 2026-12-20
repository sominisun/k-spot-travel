"use client";

import { useSyncExternalStore } from "react";

const EVENT = "ks2:lens-navigation";
const FIELDS = ["lens", "pin", "extras"] as const;
type NavigationState = Partial<Record<(typeof FIELDS)[number], string>>;

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("popstate", callback);
  };
}

function snapshot(slug: string) {
  const params = new URLSearchParams(window.location.search);
  if (params.has("lens")) return params.toString();
  try { return sessionStorage.getItem(`ks2:route:${slug}`) ?? ""; }
  catch { return ""; }
}

export function useLensNavigation(slug: string) {
  const value = useSyncExternalStore(subscribe, () => snapshot(slug), () => "");
  const params = new URLSearchParams(value);

  function update(state: NavigationState) {
    const url = new URL(window.location.href);
    const saved = new URLSearchParams();
    for (const key of FIELDS) {
      const next = state[key];
      if (next) { url.searchParams.set(key, next); saved.set(key, next); }
      else url.searchParams.delete(key);
    }
    try { sessionStorage.setItem(`ks2:route:${slug}`, saved.toString()); } catch {}
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(EVENT));
  }

  return { params, update };
}
