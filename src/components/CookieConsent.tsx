"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { l, type Locale } from "@/i18n/config";
import { CONSENT_KEY, setConsent, subscribeToConsent } from "@/lib/consent";

const COPY: Record<string, { text: string; accept: string; decline: string; policy: string }> = {
  en: {
    text: "With your permission, we use optional cookies for site analytics and, after approval, Google AdSense advertising.",
    accept: "Accept all",
    decline: "Reject all",
    policy: "Privacy policy",
  },
  ko: {
    text: "동의하면 사이트 분석과 승인 후 Google AdSense 광고에 선택 쿠키를 사용합니다.",
    accept: "모두 동의",
    decline: "모두 거부",
    policy: "개인정보처리방침",
  },
  ja: {
    text: "同意いただいた場合、サイト分析と承認後のGoogle AdSense広告に任意Cookieを使用します。",
    accept: "すべて同意",
    decline: "すべて拒否",
    policy: "プライバシーポリシー",
  },
  zh: {
    text: "经您同意，我们会将可选 Cookie 用于网站分析以及获批后的 Google AdSense 广告。",
    accept: "全部接受",
    decline: "全部拒绝",
    policy: "隐私政策",
  },
  es: {
    text: "Con tu permiso, usamos cookies opcionales para analítica y, tras la aprobación, publicidad de Google AdSense.",
    accept: "Aceptar todo",
    decline: "Rechazar todo",
    policy: "Política de privacidad",
  },
};

export function CookieConsent({ locale }: { locale: Locale }) {
  const c = COPY[locale] ?? COPY.en;
  const show = useSyncExternalStore(
    subscribeToConsent,
    () => !localStorage.getItem(CONSENT_KEY),
    () => false,
  );

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-ink-soft">
          {c.text}{" "}
          <Link href={l(locale, "/privacy-policy")} className="font-semibold text-indigo underline underline-offset-2">
            {c.policy}
          </Link>
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setConsent("declined")}
            className="rounded-[8px] border border-line px-3.5 py-1.5 text-xs font-bold text-ink-soft"
          >
            {c.decline}
          </button>
          <button
            type="button"
            onClick={() => setConsent("accepted")}
            className="rounded-[8px] bg-ink px-3.5 py-1.5 text-xs font-bold text-paper"
          >
            {c.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
