"use client";
import { taiwanCopy } from "@/i18n/traditional";

import { EDITION_PURCHASE_COPY } from "@/data/edition-purchase-copy";
import { useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { ANALYTICS_EVENTS, emitAnalyticsEvent } from "@/lib/analytics-events";

const UNAVAILABLE_COPY: Record<Locale, string> = {
  en: "Purchase temporarily unavailable",
  ko: "구매 준비 중",
  ja: "購入準備中",
  zh: "购买暂不可用", "zh-hant": taiwanCopy("购买暂不可用"),
  es: "Compra temporalmente no disponible",
};

export function EditionCheckoutButton({
  locale,
  className,
  children,
  source,
  enabled,
}: {
  locale: Locale;
  className?: string;
  children: React.ReactNode;
  source: "edition-hero" | "edition-card" | "pricing";
  enabled: boolean;
}) {
  const pending = useRef(false);
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");

  const startCheckout = async () => {
    if (pending.current || !enabled) return;
    pending.current = true;
    setState("busy");
    try {
      let gaDebug = new URLSearchParams(window.location.search).get("ga_debug") === "1";
      try { gaDebug ||= window.sessionStorage.getItem("kspot-ga-debug") === "1"; } catch {}
      const response = await fetch("/api/editions/old-seoul-on-screen/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          gaDebug,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; checkoutUrl?: string; testMode?: boolean; mode?: string };
      if (!response.ok || !data.ok || !data.checkoutUrl) throw new Error("checkout-unavailable");
      if (data.mode !== "local") emitAnalyticsEvent(data.testMode ? ANALYTICS_EVENTS.tripEditionTestCheckoutStarted : ANALYTICS_EVENTS.tripEditionCheckoutStarted, {
        edition_slug: "old-seoul-on-screen", source, currency: "USD", value: 4.9,
        test_mode: Boolean(data.testMode),
        items: [{ item_id: "old-seoul-on-screen", item_name: "K-SPOT Trip Edition 01 - Old Seoul on Screen", price: 4.9, quantity: 1 }],
      });
      window.location.assign(data.checkoutUrl);
    } catch {
      pending.current = false;
      setState("error");
      emitAnalyticsEvent(ANALYTICS_EVENTS.tripEditionCheckoutError, { edition_slug: "old-seoul-on-screen", source });
    }
  };

  return (
    <span className="inline-grid gap-1">
      <button type="button" className={className} onClick={startCheckout} disabled={!enabled || state === "busy"}>
        {!enabled ? UNAVAILABLE_COPY[locale] : state === "busy" ? EDITION_PURCHASE_COPY[locale].busy : children}
      </button>
      {state === "error" ? (
        <small role="status" className="max-w-xs text-[10px] leading-snug text-current opacity-75">
          {EDITION_PURCHASE_COPY[locale].error}
        </small>
      ) : null}
    </span>
  );
}
