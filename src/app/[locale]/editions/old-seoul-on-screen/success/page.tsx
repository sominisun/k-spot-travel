import type { Metadata } from "next";
import Link from "next/link";
import { EditionDelivery } from "./EditionDelivery";
import { l } from "@/i18n/config";
import { resolveLocale } from "@/lib/page-utils";
import { oldSeoulEdition as edition } from "@/data/old-seoul-edition";
import { confirmEditionCheckout, issueEditionAccessToken } from "@/lib/edition-commerce";
import styles from "./Success.module.css";

export const metadata: Metadata = {
  title: "Your Old Seoul Trip Edition",
  robots: { index: false, follow: false },
};

const COPY = {
  en: { kicker: "PURCHASE COMPLETE", title: "Your Seoul day is ready.", body: "Keep this page until the PDF is safely on your phone. The download is the complete 10-page field edition.", download: "Download the Trip Edition", retry: "Check payment again", pending: "We could not confirm a completed payment yet.", help: "If you completed payment and still see this message, contact us with your order email.", back: "Back to the edition" },
  ko: { kicker: "결제 완료", title: "서울에서의 하루가 준비됐어요.", body: "PDF가 휴대폰에 저장될 때까지 이 페이지를 유지해 주세요. 다운로드 파일은 10쪽 전체 현장용 에디션입니다.", download: "Trip Edition 다운로드", retry: "결제 다시 확인", pending: "아직 완료된 결제를 확인하지 못했습니다.", help: "결제를 마쳤는데 이 화면이 보이면 주문 이메일과 함께 문의해 주세요.", back: "에디션으로 돌아가기" },
} as const;

export default async function EditionSuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ checkout_id?: string; mode?: string }>;
}) {
  const { locale } = await resolveLocale(params);
  const query = await searchParams;
  const copy = locale === "ko" ? COPY.ko : COPY.en;
  const confirmation = await confirmEditionCheckout(query.checkout_id, query.mode);
  const token = confirmation.ok ? issueEditionAccessToken(confirmation.checkoutId) : "";

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <div className={styles.mark} aria-hidden>✓</div>
        <p className={styles.kicker}>{confirmation.ok ? copy.kicker : "PAYMENT CHECK"}</p>
        <h1>{confirmation.ok ? copy.title : copy.pending}</h1>
        <p>{confirmation.ok ? copy.body : copy.help}</p>
        {confirmation.ok && token ? (
          <EditionDelivery
            href={`/api/editions/old-seoul-on-screen/download?token=${encodeURIComponent(token)}`}
            label={copy.download}
            editionSlug="old-seoul-on-screen"
            checkoutId={confirmation.checkoutId}
            orderId={confirmation.orderId}
          />
        ) : (
          <Link className={styles.primary} href={l(locale, "/editions/old-seoul-on-screen")}>{copy.retry}</Link>
        )}
        <Link className={styles.secondary} href={l(locale, "/editions/old-seoul-on-screen")}>{copy.back} →</Link>
        <dl>
          <div><dt>EDITION</dt><dd>{edition.product.name}</dd></div>
          <div><dt>FORMAT</dt><dd>{edition.product.format}</dd></div>
          <div><dt>SUPPORT</dt><dd><a href="mailto:hello@kspottravel.com">hello@kspottravel.com</a></dd></div>
        </dl>
      </section>
    </main>
  );
}
