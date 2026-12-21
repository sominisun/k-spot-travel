"use client";

import { ANALYTICS_EVENTS, emitAnalyticsEvent } from "./analytics-events";

export type EditionPurchase = {
  editionSlug: string;
  orderId: string;
  value: number;
  tax: number;
  currency: string;
  mode: "local" | "creem";
  testMode: boolean;
};

const recorded = new Set<string>();

export function recordEditionPurchase(purchase: EditionPurchase) {
  if (purchase.mode === "local") return;
  const key = `ks2-purchase:v2:${purchase.testMode ? "test" : "live"}:${purchase.orderId}`;
  if (recorded.has(key)) return;
  try { if (window.localStorage.getItem(key)) return; } catch {}
  const accepted = emitAnalyticsEvent(
    purchase.testMode ? ANALYTICS_EVENTS.tripEditionTestPurchased : ANALYTICS_EVENTS.tripEditionPurchased,
    {
      transaction_id: purchase.orderId, value: purchase.value, tax: purchase.tax,
      currency: purchase.currency, edition_slug: purchase.editionSlug, test_mode: purchase.testMode,
      items: [{ item_id: purchase.editionSlug, item_name: "K-SPOT Trip Edition 01 - Old Seoul on Screen", price: purchase.value, quantity: 1 }],
    },
  );
  // This acknowledges the analytics queue, not delivery to Google's servers.
  if (!accepted) return;
  recorded.add(key);
  try { window.localStorage.setItem(key, "1"); } catch {}
}
