"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { ADSENSE } from "@/lib/site";
import { adConsentAllowed, adScriptReady, subscribeToAds } from "@/lib/ad-consent";
import { contentPath } from "@/lib/monetization-policy";

export function AdSlot({ slot, className = "" }: { slot?: string; className?: string }) {
  const pathname = usePathname();
  const node = useRef<HTMLModElement>(null);
  const hasConsent = useSyncExternalStore(subscribeToAds, adConsentAllowed, () => false);
  const loaded = useSyncExternalStore(subscribeToAds, adScriptReady, () => false);
  const active = Boolean(ADSENSE.enabled && ADSENSE.client && ADSENSE.cmpPublished && /^\d+$/.test(slot ?? "") && hasConsent && contentPath(pathname));
  useEffect(() => {
    if (!active || !loaded || !node.current || node.current.dataset.requested) return;
    node.current.dataset.requested = "true";
    try { window.adsbygoogle?.push({}); } catch { /* Ad blockers must not affect the article. */ }
  }, [active, loaded, pathname, slot]);
  if (!active) return null;
  return <ins key={`${pathname}:${slot}`} ref={node} className={`adsbygoogle block ${className}`} data-ad-client={ADSENSE.client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />;
}
