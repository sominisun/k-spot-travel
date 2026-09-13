"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { ANALYTICS_EVENTS, emitAnalyticsEvent } from "@/lib/analytics-events";

const ERROR_COPY: Record<Locale, string> = {
  en: "Checkout is being connected. Please try again shortly.",
  ko: "결제 연결을 준비 중입니다. 잠시 후 다시 시도해 주세요.",
  ja: "決済を接続中です。しばらくしてからもう一度お試しください。",
  zh: "结账正在连接中，请稍后重试。",
  es: "Estamos conectando el pago. Inténtalo de nuevo en breve.",
};

const UNAVAILABLE_COPY: Record<Locale, string> = {
  en: "Purchase temporarily unavailable",
  ko: "구매 준비 중",
  ja: "購入準備中",
  zh: "购买暂不可用",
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
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");

  const startCheckout = async () => {
    if (state === "busy") return;
    setState("busy");
    emitAnalyticsEvent(ANALYTICS_EVENTS.tripEditionCheckoutStarted, {
      edition_slug: "old-seoul-on-screen",
      source,
      currency: "USD",
      value: 4.9,
      items: [{ item_id: "old-seoul-on-screen", item_name: "K-SPOT Trip Edition 01 - Old Seoul on Screen", price: 4.9, quantity: 1 }],
    });
    try {
      const response = await fetch("/api/editions/old-seoul-on-screen/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          gaDebug: window.sessionStorage.getItem("kspot-ga-debug") === "1",
        }),
      });
      const data = (await response.json()) as { ok?: boolean; checkoutUrl?: string };
      if (!response.ok || !data.ok || !data.checkoutUrl) throw new Error("checkout-unavailable");
      window.location.assign(data.checkoutUrl);
    } catch {
      setState("error");
      emitAnalyticsEvent(ANALYTICS_EVENTS.tripEditionCheckoutError, { edition_slug: "old-seoul-on-screen", source });
    }
  };

  return (
    <span className="inline-grid gap-1">
      <button type="button" className={className} onClick={startCheckout} disabled={!enabled || state === "busy"}>
        {!enabled ? UNAVAILABLE_COPY[locale] : state === "busy" ? "Connecting…" : children}
      </button>
      {state === "error" ? (
        <small role="status" className="max-w-xs text-[10px] leading-snug text-current opacity-75">
          {ERROR_COPY[locale]}
        </small>
      ) : null}
    </span>
  );
}
