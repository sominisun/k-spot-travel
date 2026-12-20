import { taiwanCopy } from "@/i18n/traditional";
import type { Metadata } from "next";
import Link from "next/link";
import { EditionDelivery } from "./EditionDelivery";
import { l } from "@/i18n/config";
import { resolveLocale } from "@/lib/page-utils";
import { oldSeoulEdition as edition } from "@/data/old-seoul-edition";
import { confirmEditionCheckout, issueEditionAccessToken } from "@/lib/edition-commerce";
import { EDITION_PDF_FILES } from "@/data/edition-pdf-files";
import { EDITION_PURCHASE_COPY } from "@/data/edition-purchase-copy";
import styles from "./Success.module.css";

export const metadata: Metadata = {
  title: "Your Old Seoul Trip Edition",
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

const COPY = {
  en: { kicker: "PURCHASE COMPLETE", check: "PAYMENT CHECK", title: "Your Seoul day is ready.", body: "Keep this page until the PDF is safely on your phone. The download is the complete 10-page field edition.", download: "Download the Trip Edition", retry: "Check payment again", pending: "We could not confirm a completed payment yet.", help: "If you completed payment and still see this message, contact us with your order email.", back: "Back to the edition", edition: "EDITION", format: "FORMAT", support: "SUPPORT" },
  ko: { kicker: "결제 완료", check: "결제 확인", title: "서울에서의 하루가 준비됐어요.", body: "PDF가 휴대폰에 저장될 때까지 이 페이지를 유지해 주세요. 다운로드 파일은 10쪽 전체 현장용 에디션입니다.", download: "Trip Edition 다운로드", retry: "결제 다시 확인", pending: "아직 완료된 결제를 확인하지 못했습니다.", help: "결제를 마쳤는데 이 화면이 보이면 주문 이메일과 함께 문의해 주세요.", back: "에디션으로 돌아가기", edition: "에디션", format: "형식", support: "문의" },
  ja: { kicker: "購入完了", check: "決済確認", title: "ソウルの一日を用意しました。", body: "PDFがスマートフォンに保存されるまで、このページを閉じないでください。ダウンロードは全10ページのフィールド版です。", download: "Trip Editionをダウンロード", retry: "決済を再確認", pending: "完了した決済をまだ確認できません。", help: "決済済みの場合は、注文時のメールアドレスを添えてお問い合わせください。", back: "エディションに戻る", edition: "エディション", format: "形式", support: "サポート" },
  zh: { kicker: "购买完成", check: "付款确认", title: "你的首尔一日行程已准备好。", body: "请保留此页面，直到PDF安全保存到手机。下载文件为完整10页现场版。", download: "下载Trip Edition", retry: "重新确认付款", pending: "尚未确认到已完成的付款。", help: "如果已付款仍看到此页面，请使用订单邮箱联系我们。", back: "返回此版本", edition: "版本", format: "格式", support: "客服" }, "zh-hant": taiwanCopy({ kicker: "购买完成", check: "付款确认", title: "你的首尔一日行程已准备好。", body: "请保留此页面，直到PDF安全保存到手机。下载文件为完整10页现场版。", download: "下载Trip Edition", retry: "重新确认付款", pending: "尚未确认到已完成的付款。", help: "如果已付款仍看到此页面，请使用订单邮箱联系我们。", back: "返回此版本", edition: "版本", format: "格式", support: "客服" }),
  es: { kicker: "COMPRA COMPLETADA", check: "COMPROBAR PAGO", title: "Tu día en Seúl está listo.", body: "Mantén esta página abierta hasta guardar el PDF en tu teléfono. La descarga contiene la edición de campo completa de 10 páginas.", download: "Descargar Trip Edition", retry: "Comprobar el pago de nuevo", pending: "Aún no hemos podido confirmar un pago completado.", help: "Si ya pagaste y sigues viendo este mensaje, escríbenos desde el correo del pedido.", back: "Volver a la edición", edition: "EDICIÓN", format: "FORMATO", support: "AYUDA" },
} as const;

export default async function EditionSuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ checkout_id?: string; mode?: string; ga_debug?: string }>;
}) {
  const { locale } = await resolveLocale(params);
  const query = await searchParams;
  const copy = COPY[locale];
  const confirmation = await confirmEditionCheckout(query.checkout_id, query.mode);
  const token = confirmation.ok ? issueEditionAccessToken(confirmation.checkoutId, confirmation.mode) : "";

  const retryQuery = new URLSearchParams();
  if (query.checkout_id) retryQuery.set("checkout_id", query.checkout_id);
  if (query.mode === "local") retryQuery.set("mode", "local");
  if (query.ga_debug === "1") retryQuery.set("ga_debug", "1");
  const supportUrl = `mailto:hello@kspottravel.com?subject=${encodeURIComponent("Trip Edition · " + (confirmation.ok ? confirmation.orderId : "Payment / download help"))}`;

  return (
    <div className={styles.page}>
      <section className={styles.card}>
        <div className={styles.mark} aria-hidden>{confirmation.ok ? "✓" : "…"}</div>
        <p className={styles.kicker}>{confirmation.ok ? copy.kicker : copy.check}</p>
        <h1>{confirmation.ok ? copy.title : copy.pending}</h1>
        <p>{confirmation.ok ? copy.body : copy.help}</p>
        {confirmation.ok && token ? (
          <EditionDelivery
            href={`/api/editions/old-seoul-on-screen/download?token=${encodeURIComponent(token)}&locale=${locale}`}
            label={copy.download}
            editionSlug="old-seoul-on-screen"
            locale={locale}
            filename={EDITION_PDF_FILES[locale]}
            value={confirmation.value}
            tax={confirmation.tax}
            currency={confirmation.currency}
            mode={confirmation.mode}
            testMode={confirmation.testMode}
            orderId={confirmation.orderId}
          />
        ) : query.checkout_id ? (
          <a className={styles.primary} href={`${l(locale, "/editions/old-seoul-on-screen/success")}?${retryQuery}`}>{copy.retry}</a>
        ) : null}
        {confirmation.ok ? <p className="break-all text-xs">{confirmation.testMode ? "TEST · " : ""}{confirmation.orderId}</p> : null}
        <Link className={styles.secondary} href={l(locale, "/editions/old-seoul-on-screen")}>{copy.back} →</Link>
        <dl>
          <div><dt>{copy.edition}</dt><dd>{edition.product.name}</dd></div>
          <div><dt>{copy.format}</dt><dd>{EDITION_PURCHASE_COPY[locale].format}</dd></div>
          <div><dt>{copy.support}</dt><dd><a href={supportUrl}>hello@kspottravel.com</a></dd></div>
        </dl>
      </section>
    </div>
  );
}
