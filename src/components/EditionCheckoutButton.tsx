"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";

const ERROR_COPY: Record<Locale, string> = {
  en: "Checkout is being connected. Please try again shortly.",
  ko: "결제 연결을 준비 중입니다. 잠시 후 다시 시도해 주세요.",
  ja: "決済を接続中です。しばらくしてからもう一度お試しください。",
  zh: "结账正在连接中，请稍后重试。",
  es: "Estamos conectando el pago. Inténtalo de nuevo en breve.",
};

export function EditionCheckoutButton({
  locale,
  className,
  children,
  source,
}: {
  locale: Locale;
  className?: string;
  children: React.ReactNode;
  source: "edition-hero" | "edition-card" | "pricing";
}) {
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");

  const startCheckout = async () => {
    if (state === "busy") return;
    setState("busy");
    window.dispatchEvent(new CustomEvent("ks2:analytics-event", {
      detail: { name: "trip_edition_checkout_started", edition_slug: "old-seoul-on-screen", source },
    }));
    try {
      const response = await fetch("/api/editions/old-seoul-on-screen/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale }),
      });
      const data = (await response.json()) as { ok?: boolean; checkoutUrl?: string };
      if (!response.ok || !data.ok || !data.checkoutUrl) throw new Error("checkout-unavailable");
      window.location.assign(data.checkoutUrl);
    } catch {
      setState("error");
      window.dispatchEvent(new CustomEvent("ks2:analytics-event", {
        detail: { name: "trip_edition_checkout_error", edition_slug: "old-seoul-on-screen", source },
      }));
    }
  };

  return (
    <span className="inline-grid gap-1">
      <button type="button" className={className} onClick={startCheckout} disabled={state === "busy"}>
        {state === "busy" ? "Connecting…" : children}
      </button>
      {state === "error" ? (
        <small role="status" className="max-w-xs text-[10px] leading-snug text-current opacity-75">
          {ERROR_COPY[locale]}
        </small>
      ) : null}
    </span>
  );
}
