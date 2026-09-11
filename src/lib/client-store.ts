"use client";

// localStorage-backed client state: wishlist hearts, pilgrimage stamps,
// and the Route Pass flag. No accounts needed — by design (1-person ops).

const WISH_KEY = "ks2-wishlist";
const STAMP_KEY = "ks2-stamps";
const PASS_KEY = "ks2-pass";
export const WISH_EVENT = "ks2:wish";
export const STAMP_EVENT = "ks2:stamp";
export const MY_LENS_EVENT = "ks2:my-lens";

function read(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]") as string[];
  } catch {
    return [];
  }
}

function write(key: string, value: string[], event: string) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(event));
}

// --- wishlist ---------------------------------------------------------------

export function wishList(): string[] {
  return read(WISH_KEY);
}
export function wishCount(): number {
  return read(WISH_KEY).length;
}
export function isWished(id: string): boolean {
  return read(WISH_KEY).includes(id);
}
export function toggleWish(id: string): boolean {
  const cur = read(WISH_KEY);
  const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
  write(WISH_KEY, next, WISH_EVENT);
  return next.includes(id);
}

// --- pilgrimage stamps --------------------------------------------------------

export function stampList(): string[] {
  return read(STAMP_KEY);
}
export function isStamped(spotSlug: string): boolean {
  return read(STAMP_KEY).includes(spotSlug);
}
export function toggleStamp(spotSlug: string): boolean {
  const cur = read(STAMP_KEY);
  const next = cur.includes(spotSlug)
    ? cur.filter((x) => x !== spotSlug)
    : [...cur, spotSlug];
  write(STAMP_KEY, next, STAMP_EVENT);
  return next.includes(spotSlug);
}

// --- route pass -----------------------------------------------------------------

const PASS_TOKEN_KEY = "ks2-pass-token";
const PASS_TIER_KEY = "ks2-pass-tier";

export function hasPass(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(PASS_KEY) === "1";
}
/** Store the server-issued pass token (demo mode passes "demo"). */
export function grantPass(token = "demo", tier: "pass" | "insider" = "pass") {
  localStorage.setItem(PASS_KEY, "1");
  localStorage.setItem(PASS_TOKEN_KEY, token);
  localStorage.setItem(PASS_TIER_KEY, tier);
}
export function passToken(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(PASS_TOKEN_KEY) ?? "";
}
export function passTier(): "pass" | "insider" | null {
  if (typeof window === "undefined") return null;
  const t = localStorage.getItem(PASS_TIER_KEY);
  return t === "insider" || t === "pass" ? t : hasPass() ? "pass" : null;
}

// --- My Korea Lens -----------------------------------------------------------

const MY_LENS_KEY = "ks2-my-korea-lens";

export interface SavedKoreaLens {
  version: 1;
  selected: string[];
  resultId: string;
  savedAt: string;
}

export function myLensSnapshot(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(MY_LENS_KEY) ?? "";
}

export function savedKoreaLens(snapshot = myLensSnapshot()): SavedKoreaLens | null {
  try {
    if (!snapshot) return null;
    const value = JSON.parse(snapshot) as SavedKoreaLens;
    return value.version === 1 && Array.isArray(value.selected) ? value : null;
  } catch {
    return null;
  }
}

export function saveKoreaLens(value: SavedKoreaLens) {
  localStorage.setItem(MY_LENS_KEY, JSON.stringify(value));
  window.dispatchEvent(new Event(MY_LENS_EVENT));
}
