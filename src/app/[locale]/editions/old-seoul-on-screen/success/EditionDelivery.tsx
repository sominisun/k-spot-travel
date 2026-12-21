"use client";
import { taiwanCopy } from "@/i18n/traditional";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { consentAccepted, subscribeToConsent } from "@/lib/consent";
import { ANALYTICS_EVENTS, ANALYTICS_READY_EVENT, emitAnalyticsEvent } from "@/lib/analytics-events";
import { recordEditionPurchase, type EditionPurchase } from "@/lib/edition-purchase-analytics";
import { LOCALES, LOCALE_LABELS, isLocale, type Locale } from "@/i18n/config";
import { EDITION_PDF_FILES, EDITION_PDF_LANGUAGE_LABEL } from "@/data/edition-pdf-files";

const COPY = {
  en: { busy: "Preparing your PDF…", ready: "PDF received. Save it to Files and open the saved copy before leaving.", error: "The PDF could not be delivered. Try again, or contact support below. Do not pay again." },
  ko: { busy: "PDF를 준비하고 있습니다…", ready: "PDF를 받았습니다. 파일 앱에 저장한 뒤 출발 전에 저장한 파일을 열어 보세요.", error: "PDF를 전달하지 못했습니다. 다시 시도하거나 아래로 문의해 주세요. 다시 결제할 필요는 없습니다." },
  ja: { busy: "PDFを準備しています…", ready: "PDFを受信しました。ファイルに保存し、出発前に保存したファイルを開いてください。", error: "PDFを受信できませんでした。再試行するか、下記へお問い合わせください。再度の支払いは不要です。" },
  zh: { busy: "正在准备PDF…", ready: "已收到PDF。请保存到文件，并在出发前打开已保存的副本。", error: "PDF未能送达。请重试或通过下方方式联系客服，无需再次付款。" }, "zh-hant": taiwanCopy({ busy: "正在准备PDF…", ready: "已收到PDF。请保存到文件，并在出发前打开已保存的副本。", error: "PDF未能送达。请重试或通过下方方式联系客服，无需再次付款。" }),
  es: { busy: "Preparando el PDF…", ready: "PDF recibido. Guárdalo en Archivos y abre la copia guardada antes de salir.", error: "No se pudo entregar el PDF. Inténtalo otra vez o contacta con el soporte de abajo. No vuelvas a pagar." },
} as const;

type Props = EditionPurchase & { href: string; label: string; locale: Locale; filename: string };

export function EditionDelivery({ href, label, locale, ...purchase }: Props) {
  const [pdfLocale, setPdfLocale] = useState<Locale>(locale);
  const filename = EDITION_PDF_FILES[pdfLocale];
  const query = new URLSearchParams(href.split("?")[1]);
  query.set("locale", pdfLocale);
  const downloadHref = `${href.split("?")[0]}?${query}`;
  const hasConsent = useSyncExternalStore(subscribeToConsent, consentAccepted, () => false);
  const [state, setState] = useState<"idle" | "busy" | "ready" | "error">("idle");
  const pending = useRef(false);
  const { editionSlug, orderId, value, tax, currency, mode, testMode } = purchase;

  useEffect(() => {
    if (!hasConsent) return;
    const send = () => recordEditionPurchase({ editionSlug, orderId, value, tax, currency, mode, testMode });
    window.addEventListener(ANALYTICS_READY_EVENT, send);
    const timer = window.setTimeout(send, 0);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(ANALYTICS_READY_EVENT, send);
    };
  }, [hasConsent, editionSlug, orderId, value, tax, currency, mode, testMode]);

  const download = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    setState("busy");
    try {
      const response = await fetch(downloadHref, { cache: "no-store", referrerPolicy: "no-referrer" });
      if (!response.ok || !response.headers.get("content-type")?.includes("application/pdf")) throw new Error("delivery-failed");
      const blob = await response.blob();
      if (!blob.size) throw new Error("empty-pdf");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      setState("ready");
      if (mode !== "local") emitAnalyticsEvent(testMode ? ANALYTICS_EVENTS.tripEditionTestDownloaded : ANALYTICS_EVENTS.tripEditionDownloaded, {
        edition_slug: editionSlug, transaction_id: orderId, test_mode: testMode, pdf_locale: pdfLocale,
      });
    } catch {
      setState("error");
      if (mode !== "local") emitAnalyticsEvent(ANALYTICS_EVENTS.tripEditionDownloadError, { edition_slug: editionSlug, test_mode: testMode });
    } finally {
      pending.current = false;
    }
  };

  return (
    <div>
      <label className="mb-4 block text-sm font-semibold">
        {EDITION_PDF_LANGUAGE_LABEL[locale]}
        <select value={pdfLocale} disabled={state === "busy"} onChange={event => {
          if (isLocale(event.target.value)) { setPdfLocale(event.target.value); setState("idle"); }
        }} className="mt-2 block w-full rounded-[6px] border border-slate-300 bg-white px-3 py-3 text-slate-900">
          {LOCALES.map(language => <option key={language} value={language}>{LOCALE_LABELS[language]}</option>)}
        </select>
      </label>
      <a href={downloadHref} download={filename} referrerPolicy="no-referrer" aria-disabled={state === "busy"} onClick={download}
        className="block rounded-[6px] bg-[#315be8] px-6 py-4 text-center text-sm font-extrabold text-white hover:bg-[#2449c9]">
        {state === "busy" ? COPY[locale].busy : `${label} ↓`}
      </a>
      <p role="status" className="mt-3 text-sm leading-relaxed">{state === "ready" ? COPY[locale].ready : state === "error" ? COPY[locale].error : ""}</p>
    </div>
  );
}
