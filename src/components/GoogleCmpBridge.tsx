"use client";
import { usePathname } from "next/navigation";
import { contentPath } from "@/lib/monetization-policy";
import { useEffect } from "react";
import { ADSENSE } from "@/lib/site";
import { permitsAds, setAdConsent, setCmpReady } from "@/lib/ad-consent";

export function GoogleCmpBridge() {
  const pathname = usePathname();
  useEffect(() => {
    if (!ADSENSE.client || !ADSENSE.cmpPublished || !contentPath(pathname)) return;
    let disposed = false;
    let attached = false;
    let listenerId: number | undefined;
    window.googlefc ??= { callbackQueue: [] };
    window.googlefc.callbackQueue ??= [];
    const connect = () => {
      if (disposed || attached || !window.__tcfapi) return;
      attached = true;
      window.__tcfapi("addEventListener", 2, (data, success) => {
        listenerId = data?.listenerId;
        if (disposed) {
          if (listenerId !== undefined) window.__tcfapi?.("removeEventListener", 2, () => {}, listenerId);
          return;
        }
        setCmpReady(Boolean(success && data?.cmpStatus === "loaded"));
        const allow = permitsAds(data, success);
        setAdConsent(allow);
        const state = allow ? "granted" : "denied";
        window.gtag?.("consent", "update", { ad_storage: state, ad_user_data: state, ad_personalization: state });
      });
    };
    window.googlefc.callbackQueue.push({ CONSENT_API_READY: connect });
    connect();
    return () => {
      disposed = true;
      if (listenerId !== undefined) window.__tcfapi?.("removeEventListener", 2, () => {}, listenerId);
      setAdConsent(false);
      setCmpReady(false);
    };
  }, [pathname]);
  return null;
}
