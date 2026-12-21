"use client";
import { taiwanCopy } from "@/i18n/traditional";

import { useSyncExternalStore } from "react";
import { l, type Locale } from "@/i18n/config";
import { consentChoice, setConsent, subscribeToConsent } from "@/lib/consent";

const COPY: Record<string, { text: string; accept: string; decline: string; policy: string }> = {
  en: {
    text: "Allow optional site analytics? Advertising choices, when available, are managed separately in Google’s consent message.",
    accept: "Allow analytics",
    decline: "Decline analytics",
    policy: "Privacy policy",
  },
  ko: {
    text: "선택 사항인 사이트 분석에 동의하시나요? 광고 동의는 제공되는 경우 Google 동의창에서 별도로 관리합니다.",
    accept: "분석 동의",
    decline: "분석 거부",
    policy: "개인정보처리방침",
  },
  ja: {
    text: "任意のサイト分析を許可しますか？広告の選択は、提供される場合、Googleの同意画面で別途管理します。",
    accept: "分析を許可",
    decline: "分析を拒否",
    policy: "プライバシーポリシー",
  },
  zh: {
    text: "是否允许可选的网站分析？广告选项会在提供时通过Google同意窗口单独管理。",
    accept: "允许分析",
    decline: "拒绝分析",
    policy: "隐私政策",
  }, "zh-hant": taiwanCopy({
    text: "是否允许可选的网站分析？广告选项会在提供时通过Google同意窗口单独管理。",
    accept: "允许分析",
    decline: "拒绝分析",
    policy: "隐私政策",
  }),
  es: {
    text: "¿Permites la analítica opcional? Las preferencias publicitarias se gestionan por separado en el mensaje de consentimiento de Google, cuando esté disponible.",
    accept: "Permitir analítica",
    decline: "Rechazar analítica",
    policy: "Política de privacidad",
  },
};

export function CookieConsent({ locale }: { locale: Locale }) {
  const c = COPY[locale] ?? COPY.en;
  const show = useSyncExternalStore(
    subscribeToConsent,
    () => !consentChoice(),
    () => false,
  );

  if (!show) return null;

  return (
    <div role="region" aria-label={c.policy} className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-ink-soft">
          {c.text}{" "}
          <a href={l(locale, "/privacy-policy")} className="font-semibold text-indigo underline underline-offset-2">
            {c.policy}
          </a>
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setConsent("declined")}
            className="min-h-11 rounded-[8px] border border-line px-3.5 py-1.5 text-xs font-bold text-ink-soft"
          >
            {c.decline}
          </button>
          <button
            type="button"
            onClick={() => setConsent("accepted")}
            className="min-h-11 rounded-[8px] bg-ink px-3.5 py-1.5 text-xs font-bold text-paper"
          >
            {c.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
