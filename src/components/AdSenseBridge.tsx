"use client";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { adConsentAllowed, setAdConsent, setAdScriptReady, setCmpReady, subscribeToAds } from "@/lib/ad-consent";
import { contentPath } from "@/lib/monetization-policy";
import { ADSENSE } from "@/lib/site";

export function AdSenseBridge() {
  const pathname = usePathname();
  const hasConsent = useSyncExternalStore(subscribeToAds, adConsentAllowed, () => false);
  const eligible = contentPath(pathname);
  useEffect(() => {
    if (!ADSENSE.client || !ADSENSE.cmpPublished) return;
    const queue = window.adsbygoogle ??= Object.assign([] as object[], { pauseAdRequests: 1 });
    queue.pauseAdRequests = ADSENSE.enabled && hasConsent && eligible ? 0 : 1;
    if (eligible && !document.getElementById("ks2-google-adsense")) {
      // The AdSense tag starts Google's CMP; ad requests remain paused until allowed.
      const script = document.createElement("script");
      script.id = "ks2-google-adsense";
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE.client}`;
      script.addEventListener("load", setAdScriptReady, { once: true });
      script.addEventListener("error", () => {
        setAdConsent(false);
        setCmpReady(false);
        script.remove();
      }, { once: true });
      document.head.appendChild(script);
    }
    return () => { if (window.adsbygoogle) window.adsbygoogle.pauseAdRequests = 1; };
  }, [hasConsent, eligible]);
  return null;
}
