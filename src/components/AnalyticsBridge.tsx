"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { consentAccepted, subscribeToConsent } from "@/lib/consent";
import { ANALYTICS_EVENT, ANALYTICS_READY_EVENT } from "@/lib/analytics-events";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const debugSessionKey = "kspot-ga-debug";

type AnalyticsEventDetail = Record<string, unknown> & { name: string };
type ConsentState = "granted" | "denied";

const STANDARD_ECOMMERCE_EVENT: Partial<Record<string, "view_item" | "begin_checkout" | "purchase">> = {
  trip_edition_viewed: "view_item",
  trip_edition_checkout_started: "begin_checkout",
  trip_edition_purchased: "purchase",
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __ks2GaConfigured?: boolean;
    __ks2AnalyticsDebug?: Array<{ name: string; parameters: Record<string, unknown> }>;
  }
}

function updateGoogleConsent(state: ConsentState) {
  window.gtag?.("consent", "update", {
    analytics_storage: state,
  });
}

export function AnalyticsBridge() {
  const pathname = usePathname();
  const privatePage = /\/(privacy-policy|terms)\/?$/.test(pathname);
  const enabled = useSyncExternalStore(
    subscribeToConsent,
    consentAccepted,
    () => false,
  );

  useEffect(() => {
    if (!measurementId || privatePage) return;

    const debugQuery = new URLSearchParams(window.location.search).get("ga_debug");
    let debugMode = debugQuery === "1";
    try {
      if (debugQuery === "1") window.sessionStorage.setItem(debugSessionKey, "1");
      if (debugQuery === "0") window.sessionStorage.removeItem(debugSessionKey);
      debugMode ||= window.sessionStorage.getItem(debugSessionKey) === "1";
    } catch { /* Storage restrictions must not break delivery. */ }
    const safeUrl = (input: string) => {
      if (!input) return "";
      const url = new URL(input);
      ["checkout_id", "order_id", "signature", "request_id", "customer_id", "token"].forEach((key) => url.searchParams.delete(key));
      return url.toString();
    };
    window.dataLayer = window.dataLayer ?? [];
    window.gtag = window.gtag ?? ((...args: unknown[]) => window.dataLayer?.push(args));
    updateGoogleConsent(enabled ? "granted" : "denied");
    if (!enabled) return;

    if (!window.__ks2GaConfigured) {
      window.gtag("js", new Date());
      window.gtag("config", measurementId, {
        anonymize_ip: true,
        debug_mode: debugMode,
        page_location: safeUrl(window.location.href),
        page_referrer: safeUrl(document.referrer),
      });
      window.__ks2GaConfigured = true;
    }

    const forwardEvent = (event: Event) => {
      const detail = (event as CustomEvent<AnalyticsEventDetail>).detail;
      if (!detail?.name) return;

      const { name, ...parameters } = detail;
      const category = name.startsWith("my_korea_lens_")
        ? "my_korea_lens"
        : name.startsWith("trip_edition_")
          ? "trip_edition"
          : "korea_lens";
      window.gtag?.("event", name, {
        ...parameters,
        page_location: safeUrl(window.location.href),
        page_referrer: safeUrl(document.referrer),
        event_category: category,
        ...(debugMode ? { debug_mode: true } : {}),
      });
      const standardEvent = STANDARD_ECOMMERCE_EVENT[name];
      if (standardEvent) {
        window.gtag?.("event", standardEvent, {
          ...parameters,
          page_location: safeUrl(window.location.href),
          page_referrer: safeUrl(document.referrer),
          ...(debugMode ? { debug_mode: true } : {}),
        });
      }
      event.preventDefault();
      if (debugMode) {
        window.__ks2AnalyticsDebug = window.__ks2AnalyticsDebug ?? [];
        window.__ks2AnalyticsDebug.push({ name, parameters });
        console.info("[K-SPOT GA4 debug]", name, parameters);
      }
    };

    window.addEventListener(ANALYTICS_EVENT, forwardEvent);
    window.dispatchEvent(new Event(ANALYTICS_READY_EVENT));
    return () => {
      window.removeEventListener(ANALYTICS_EVENT, forwardEvent);
    };
  }, [enabled, privatePage]);

  if (!measurementId || !enabled || privatePage) return null;

  return (
    <Script
      id="ks2-google-analytics"
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="afterInteractive"
    />
  );
}
