import { taiwanCopy } from "@/i18n/traditional";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { DEFAULT_LOCALE, isLocale, PUBLISHED_LOCALES, LANGUAGE_TAGS, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dict";
import { FONT_VARS, localeClass } from "@/i18n/fonts";
import { ADSENSE, SITE } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatDock } from "@/components/ChatDock";
import { CookieConsent } from "@/components/CookieConsent";
import { AnalyticsBridge } from "@/components/AnalyticsBridge";
import { VisitAnalytics } from "@/components/VisitAnalytics";
import { GoogleCmpBridge } from "@/components/GoogleCmpBridge";
import { AdSenseBridge } from "@/components/AdSenseBridge";
import { SITE_CAPABILITIES } from "@/lib/capabilities";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const GA_CONSENT_DEFAULT = `
window.adsbygoogle = window.adsbygoogle || [];
window.adsbygoogle.pauseAdRequests = 1;
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
window.gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500
});`;

export function generateStaticParams() {
  return PUBLISHED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const dict = getDict(locale);
  return {
    metadataBase: new URL(SITE.url),
    ...(ADSENSE.client ? { other: { "google-adsense-account": ADSENSE.client } } : {}),
    title: {
      default: dict.meta.siteTitle,
      template: `%s · ${SITE.name}`,
    },
    description: dict.meta.siteDesc,
    alternates: {
      canonical: `/${locale}`,
      languages: { ...Object.fromEntries(PUBLISHED_LOCALES.map((loc) => [LANGUAGE_TAGS[loc], `/${loc}`])), "x-default": `/${DEFAULT_LOCALE}` },
    },
    openGraph: {
      siteName: SITE.name,
      title: dict.meta.siteTitle,
      description: dict.meta.siteDesc,
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDict(locale);

  return (
    <html lang={LANGUAGE_TAGS[locale]} className={`${FONT_VARS} ${localeClass(locale)}`}>
      <body>
        {/* Scripts stay out of <head>: the AdSense tag inserts its own script there before hydration. */}
        {GA_MEASUREMENT_ID || ADSENSE.client ? (
          <script
            id="ks2-google-consent-default"
            dangerouslySetInnerHTML={{ __html: GA_CONSENT_DEFAULT }}
          />
        ) : null}
        {ADSENSE.client ? (
          // defer, not async: React hoists async scripts above the pause default.
          <script
            defer
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE.client}`}
            crossOrigin="anonymous"
            suppressHydrationWarning
          />
        ) : null}
        <a href="#main-content" className="skip-link">{{ en: "Skip to content", ko: "본문으로 바로가기", ja: "本文へスキップ", zh: "跳至正文", "zh-hant": taiwanCopy("跳至正文"), es: "Saltar al contenido" }[locale]}</a>
        <GoogleCmpBridge />
        <AdSenseBridge />
        <Header locale={locale} dict={dict.nav} />
        <main id="main-content" tabIndex={-1} className="min-h-[70vh]">{children}</main>
        <Footer locale={locale} dict={dict} newsletterEnabled={SITE_CAPABILITIES.newsletter} />
        <ChatDock
          locale={locale}
          dict={dict.chat}
          aiEnabled={SITE_CAPABILITIES.chatbotMode === "ai-assisted"}
          feedbackEnabled={SITE_CAPABILITIES.chatFeedback}
        />
        <AnalyticsBridge />
        <VisitAnalytics />
        <CookieConsent locale={locale} />
      </body>
    </html>
  );
}
