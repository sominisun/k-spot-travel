"use client";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { adConsentAllowed, setAdScriptReady, subscribeToAds } from "@/lib/ad-consent";
import { adEligiblePath } from "@/lib/monetization-policy";
import { ADSENSE } from "@/lib/site";

export function AdSenseBridge() {
  const pathname = usePathname();
  const hasConsent = useSyncExternalStore(subscribeToAds, adConsentAllowed, () => false);
  const eligible = adEligiblePath(pathname);
  useEffect(() => {
    if (!ADSENSE.client) return;
    const queue = window.adsbygoogle ??= Object.assign([] as object[], { pauseAdRequests: 1 });
    queue.pauseAdRequests = ADSENSE.enabled && hasConsent && eligible ? 0 : 1;
    return () => { if (window.adsbygoogle) window.adsbygoogle.pauseAdRequests = 1; };
  }, [hasConsent, eligible]);
  useEffect(() => {
    // The tag itself is a static script in the layout head.
    const script = document.querySelector('script[src*="pagead/js/adsbygoogle.js"]');
    if (!script) return;
    if (window.adsbygoogle?.loaded) { setAdScriptReady(); return; }
    script.addEventListener("load", setAdScriptReady, { once: true });
    return () => script.removeEventListener("load", setAdScriptReady);
  }, []);
  return null;
}
