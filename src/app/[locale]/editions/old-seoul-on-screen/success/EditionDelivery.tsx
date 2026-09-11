"use client";

import { useEffect, useSyncExternalStore } from "react";
import { consentAccepted, subscribeToConsent } from "@/lib/consent";

type Props = {
  href: string;
  label: string;
  editionSlug: string;
  checkoutId: string;
  orderId: string;
};

export function EditionDelivery({ href, label, editionSlug, checkoutId, orderId }: Props) {
  const hasConsent = useSyncExternalStore(subscribeToConsent, consentAccepted, () => false);

  useEffect(() => {
    if (!hasConsent) return;
    const storageKey = `ks2-purchase:${checkoutId}`;
    if (sessionStorage.getItem(storageKey)) return;
    sessionStorage.setItem(storageKey, "1");

    const timer = window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent("ks2:analytics-event", {
        detail: {
          name: "purchase",
          transaction_id: orderId,
          value: 4.9,
          currency: "USD",
          edition_slug: editionSlug,
          items: [{ item_id: editionSlug, item_name: "K-SPOT Trip Edition 01 - Old Seoul on Screen", price: 4.9, quantity: 1 }],
        },
      }));
    }, 0);

    return () => window.clearTimeout(timer);
  }, [checkoutId, editionSlug, hasConsent, orderId]);

  return (
    <a
      href={href}
      className="block rounded-[6px] bg-[#315be8] px-6 py-4 text-center text-sm font-extrabold text-white hover:bg-[#2449c9]"
      onClick={() => window.dispatchEvent(new CustomEvent("ks2:analytics-event", {
        detail: { name: "trip_edition_downloaded", edition_slug: editionSlug, transaction_id: orderId },
      }))}
    >
      {label} ↓
    </a>
  );
}
