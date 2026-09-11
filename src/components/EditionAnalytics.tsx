"use client";

import { useEffect, useSyncExternalStore } from "react";
import { consentAccepted, subscribeToConsent } from "@/lib/consent";

export function EditionAnalytics({ editionSlug }: { editionSlug: string }) {
  const hasConsent = useSyncExternalStore(subscribeToConsent, consentAccepted, () => false);

  useEffect(() => {
    if (!hasConsent) return;
    const timer = window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent("ks2:analytics-event", {
        detail: { name: "trip_edition_viewed", edition_slug: editionSlug },
      }));
    }, 0);
    return () => window.clearTimeout(timer);
  }, [editionSlug, hasConsent]);

  return null;
}
