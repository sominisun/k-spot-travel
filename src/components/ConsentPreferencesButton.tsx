"use client";

import type { Locale } from "@/i18n/config";
import { reopenConsent } from "@/lib/consent";

const LABEL: Record<Locale, string> = {
  en: "Cookie settings",
  ko: "쿠키 설정",
  ja: "Cookie設定",
  zh: "Cookie 设置",
  es: "Configuración de cookies",
};

export function ConsentPreferencesButton({ locale }: { locale: Locale }) {
  return (
    <button
      type="button"
      onClick={reopenConsent}
      className="underline decoration-line underline-offset-2 hover:text-indigo"
    >
      {LABEL[locale]}
    </button>
  );
}
