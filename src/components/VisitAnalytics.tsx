"use client";

import { Analytics } from "@vercel/analytics/next";
import { consentChoice } from "@/lib/consent";

export function VisitAnalytics() {
  return <Analytics beforeSend={(event) => (consentChoice() === "declined" ? null : event)} />;
}
