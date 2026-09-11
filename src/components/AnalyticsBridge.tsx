"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { consentAccepted, subscribeToConsent } from "@/lib/consent";

const LENS_EVENT = "ks2:lens-event";
const PRODUCT_EVENT = "ks2:analytics-event";
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

type AnalyticsEventDetail = Record<string, unknown> & { name: string };
type ConsentState = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __ks2GaConfigured?: boolean;
  }
}

function updateGoogleConsent(state: ConsentState) {
  window.gtag?.("consent", "update", {
    analytics_storage: state,
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  });
}

export function AnalyticsBridge() {
  const enabled = useSyncExternalStore(
    subscribeToConsent,
    consentAccepted,
    () => false,
  );

  useEffect(() => {
    if (!measurementId) return;

    const debugMode = new URLSearchParams(window.location.search).get("ga_debug") === "1";
    window.dataLayer = window.dataLayer ?? [];
    window.gtag = window.gtag ?? ((...args: unknown[]) => window.dataLayer?.push(args));
    updateGoogleConsent(enabled ? "granted" : "denied");
    if (!enabled) return;

    if (!window.__ks2GaConfigured) {
      window.gtag("js", new Date());
      window.gtag("config", measurementId, {
        anonymize_ip: true,
        debug_mode: debugMode,
      });
      window.__ks2GaConfigured = true;
    }

    const forwardEvent = (fallbackCategory: "korea_lens" | "trip_edition") => (event: Event) => {
      const detail = (event as CustomEvent<AnalyticsEventDetail>).detail;
      if (!detail?.name) return;

      const { name, ...parameters } = detail;
      const category = name.startsWith("my_lens_") ? "my_korea_lens" : fallbackCategory;
      window.gtag?.("event", name, {
        ...parameters,
        event_category: category,
        ...(debugMode ? { debug_mode: true } : {}),
      });
    };

    const forwardLensEvent = forwardEvent("korea_lens");
    const forwardProductEvent = forwardEvent("trip_edition");
    window.addEventListener(LENS_EVENT, forwardLensEvent);
    window.addEventListener(PRODUCT_EVENT, forwardProductEvent);
    return () => {
      window.removeEventListener(LENS_EVENT, forwardLensEvent);
      window.removeEventListener(PRODUCT_EVENT, forwardProductEvent);
    };
  }, [enabled]);

  if (!measurementId) return null;

  return (
    <Script
      id="ks2-google-analytics"
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="afterInteractive"
    />
  );
}
