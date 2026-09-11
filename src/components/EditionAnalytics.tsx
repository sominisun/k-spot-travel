"use client";

import { useEffect, useSyncExternalStore } from "react";
import { consentAccepted, subscribeToConsent } from "@/lib/consent";
import { ANALYTICS_EVENTS, emitAnalyticsEvent } from "@/lib/analytics-events";

export function EditionAnalytics({ editionSlug }: { editionSlug: string }) {
  const hasConsent = useSyncExternalStore(subscribeToConsent, consentAccepted, () => false);

  useEffect(() => {
    if (!hasConsent) return;
    const timer = window.setTimeout(() => {
      emitAnalyticsEvent(ANALYTICS_EVENTS.tripEditionViewed, { edition_slug: editionSlug });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [editionSlug, hasConsent]);

  return null;
}
