"use client";

import { useEffect, useSyncExternalStore } from "react";
import { consentAccepted, subscribeToConsent } from "@/lib/consent";
import { ANALYTICS_EVENTS, emitAnalyticsEvent } from "@/lib/analytics-events";

export function EditionAnalytics({ editionSlug }: { editionSlug: string }) {
  const hasConsent = useSyncExternalStore(subscribeToConsent, consentAccepted, () => false);

  useEffect(() => {
    if (!hasConsent) return;
    const timer = window.setTimeout(() => {
      emitAnalyticsEvent(ANALYTICS_EVENTS.tripEditionViewed, {
        edition_slug: editionSlug,
        currency: "USD",
        value: 4.9,
        items: [{ item_id: editionSlug, item_name: "K-SPOT Trip Edition 01 - Old Seoul on Screen", price: 4.9, quantity: 1 }],
      });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [editionSlug, hasConsent]);

  return null;
}
