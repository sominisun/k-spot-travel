"use client";
import { taiwanCopy } from "@/i18n/traditional";

import { useSyncExternalStore } from "react";
import { cmpApiReady, setAdConsent, subscribeToAds } from "@/lib/ad-consent";
import type { Locale } from "@/i18n/config";
import { reopenConsent } from "@/lib/consent";

const LABEL: Record<Locale, string> = {
  en: "Cookie settings",
  ko: "쿠키 설정",
  ja: "Cookie設定",
  zh: "Cookie 设置", "zh-hant": taiwanCopy("Cookie 设置"),
  es: "Configuración de cookies",
};

export function ConsentPreferencesButton({ locale }: { locale: Locale }) {
  const cmpReady = useSyncExternalStore(subscribeToAds, cmpApiReady, () => false);
  return (
    <span className="inline-flex flex-wrap gap-3">
    <button
      type="button"
      onClick={reopenConsent}
      className="underline decoration-line underline-offset-2 hover:text-indigo"
    >
      {LABEL[locale]}
    </button>
    {cmpReady ? <button type="button" className="underline decoration-line underline-offset-2 hover:text-indigo" onClick={() => { setAdConsent(false); window.gtag?.("consent", "update", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" }); window.googlefc?.callbackQueue.push({ CONSENT_API_READY: () => window.googlefc?.showRevocationMessage?.() }); }}>{{ en: "Advertising privacy", ko: "광고 개인정보 설정", ja: "広告のプライバシー設定", zh: "广告隐私设置", "zh-hant": taiwanCopy("广告隐私设置"), es: "Privacidad publicitaria" }[locale]}</button> : null}
    </span>
  );
}
