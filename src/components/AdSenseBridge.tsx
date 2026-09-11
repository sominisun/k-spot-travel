"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { consentAccepted, subscribeToConsent } from "@/lib/consent";
import { contentPath } from "@/lib/monetization-policy";
import { ADSENSE } from "@/lib/site";

export function AdSenseBridge() {
  const pathname = usePathname();
  const hasConsent = useSyncExternalStore(subscribeToConsent, consentAccepted, () => false);

  if (!ADSENSE.client || !hasConsent || !contentPath(pathname)) return null;

  return (
    <Script
      id="ks2-google-adsense"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE.client}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
