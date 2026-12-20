import { taiwanCopy } from "@/i18n/traditional";
import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { l } from "@/i18n/config";
import { localeParams, resolveLocale } from "@/lib/page-utils";
import { SITE } from "@/lib/site";
import { oldSeoulEdition as edition } from "@/data/old-seoul-edition";
import { Icon, Kicker } from "@/components/ui";
import { EditionCheckoutButton } from "@/components/EditionCheckoutButton";
import { SITE_CAPABILITIES } from "@/lib/capabilities";

const COPY = {
  en: {
    title: "One paid edition. Everything else stays open.",
    sub: "Read the story, places and safety notes for free. Pay once when you want the finished day sequence in your pocket.",
    freeName: "K-SPOT Editorial",
    freeFeatures: ["Korea Lens stories and screen context", "Basic place access and visit etiquette", "Free Trip Cut overview and sources"],
    editionName: "Trip Edition 01",
    editionUnit: "one-time · Old Seoul on Screen",
    features: ["10-page mobile-ready PDF · English edition", "Timed order, transfers and walking buffers", "Korean address cards and map QR codes", "Rain, low-energy, Monday and Sunday alternatives", "Source links, version and information date"],
    cta: "View Old Seoul on Screen",
    refundTitle: "Clear digital-product refund",
    refund: edition.product.refund,
  },
  ko: {
    title: "유료 에디션은 하나, 나머지는 공개합니다.",
    sub: "이야기·장소·안전 정보는 무료로 읽고, 완성된 하루 동선이 필요할 때 한 번만 결제하세요.",
    freeName: "K-SPOT 에디토리얼",
    freeFeatures: ["Korea Lens 원문과 화면 맥락", "장소 기본 접근 정보와 방문 예절", "무료 Trip Cut 개요와 출처"],
    editionName: "Trip Edition 01",
    editionUnit: "1회 결제 · Old Seoul on Screen",
    features: ["모바일용 10쪽 PDF · 영어판", "시간순 동선·구간별 이동·도보 버퍼", "한국어 주소 카드와 지도 QR", "우천·저강도·월요일·일요일 대체안", "출처 링크·버전·정보 기준일"],
    cta: "Old Seoul on Screen 보기",
    refundTitle: "명확한 디지털 상품 환불 기준",
    refund: "PDF를 다운로드하거나 전달받지 않았다면 구매 후 14일 이내 전액 환불됩니다. 주문 이메일과 함께 hello@kspottravel.com으로 문의하세요.",
  },
  ja: {
    title: "有料版はひとつ。それ以外は公開します。",
    sub: "物語、場所、安全情報は無料で読み、完成した一日の順番を持ち歩きたいときだけ一度支払います。",
    freeName: "K-SPOT エディトリアル",
    freeFeatures: ["Korea Lensの物語と画面背景", "場所への基本アクセスと訪問マナー", "無料Trip Cutの概要と出典"],
    editionName: "Trip Edition 01", editionUnit: "買い切り · Old Seoul on Screen",
    features: ["モバイル対応10ページPDF · 英語版", "時間順の行程、乗り換え、徒歩の余裕", "韓国語住所カードと地図QR", "雨、低負荷、月曜・日曜の代替案", "出典リンク、版、情報確認日"],
    cta: "Old Seoul on Screenを見る", refundTitle: "明確なデジタル商品返金条件",
    refund: "PDFをダウンロードまたは受領していない場合、購入から14日以内に全額返金します。注文メールを添えてhello@kspottravel.comへご連絡ください。",
  },
  zh: {
    title: "一款付费版本，其余内容保持开放。",
    sub: "故事、地点和安全信息可免费阅读；需要随身携带完整的一日顺序时，只需一次付款。",
    freeName: "K-SPOT 编辑内容",
    freeFeatures: ["Korea Lens故事与画面背景", "地点基本交通与访问礼仪", "免费Trip Cut概览与来源"],
    editionName: "Trip Edition 01", editionUnit: "一次性购买 · Old Seoul on Screen",
    features: ["10页手机适配PDF · 英文版", "按时间排序的路线、换乘与步行缓冲", "韩文地址卡与地图二维码", "下雨、低体力、周一及周日备用方案", "来源链接、版本与信息日期"],
    cta: "查看Old Seoul on Screen", refundTitle: "清晰的数字商品退款规则",
    refund: "如果尚未下载或收到PDF，可在购买后14天内全额退款。请使用订单邮箱联系hello@kspottravel.com。",
  }, "zh-hant": taiwanCopy({
    title: "一款付费版本，其余内容保持开放。",
    sub: "故事、地点和安全信息可免费阅读；需要随身携带完整的一日顺序时，只需一次付款。",
    freeName: "K-SPOT 编辑内容",
    freeFeatures: ["Korea Lens故事与画面背景", "地点基本交通与访问礼仪", "免费Trip Cut概览与来源"],
    editionName: "Trip Edition 01", editionUnit: "一次性购买 · Old Seoul on Screen",
    features: ["10页手机适配PDF · 英文版", "按时间排序的路线、换乘与步行缓冲", "韩文地址卡与地图二维码", "下雨、低体力、周一及周日备用方案", "来源链接、版本与信息日期"],
    cta: "查看Old Seoul on Screen", refundTitle: "清晰的数字商品退款规则",
    refund: "如果尚未下载或收到PDF，可在购买后14天内全额退款。请使用订单邮箱联系hello@kspottravel.com。",
  }),
  es: {
    title: "Una edición de pago. Todo lo demás sigue abierto.",
    sub: "Lee gratis la historia, los lugares y las notas de seguridad. Paga una vez cuando quieras llevar contigo el orden completo del día.",
    freeName: "Editorial K-SPOT",
    freeFeatures: ["Historias Korea Lens y contexto de pantalla", "Acceso básico y normas de visita", "Resumen y fuentes del Trip Cut gratuito"],
    editionName: "Trip Edition 01", editionUnit: "pago único · Old Seoul on Screen",
    features: ["PDF móvil de 10 páginas · edición en inglés", "Orden horario, traslados y margen para caminar", "Tarjetas de dirección en coreano y QR de mapas", "Alternativas para lluvia, poca energía, lunes y domingo", "Fuentes, versión y fecha de la información"],
    cta: "Ver Old Seoul on Screen", refundTitle: "Reembolso claro para el producto digital",
    refund: "Si no has descargado ni recibido el PDF, puedes solicitar un reembolso completo dentro de los 14 días posteriores a la compra. Escríbenos desde el correo del pedido a hello@kspottravel.com.",
  },
} as const;

export function generateStaticParams() {
  return localeParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, `/pricing`, { title: dict.pricing.title, description: dict.pricing.sub });
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dict, locale } = await resolveLocale(params);
  const p = dict.pricing;
  const copy = COPY[locale];
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="text-center">
        <Kicker>{p.kicker}</Kicker>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">{copy.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-ink-soft">{copy.sub}</p>
      </div>

      <div className="mx-auto mt-10 grid max-w-3xl gap-5 md:grid-cols-2">
        {/* Free tier */}
        <section className="rounded-[8px] border border-line p-6">
          <h2 className="font-display text-lg font-bold">{copy.freeName}</h2>
          <p className="mt-3 font-display text-3xl font-bold">{p.free}</p>
          <ul className="mt-5 space-y-2.5">
            {copy.freeFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
                <Icon name="check" size={15} className="mt-0.5 shrink-0 text-celadon" />
                {f}
              </li>
            ))}
          </ul>
        </section>

        {/* One paid product */}
        <section className="relative rounded-[8px] border-2 border-indigo p-6">
          <p className="absolute -top-3 left-5 bg-paper px-2 text-[11px] font-bold tracking-[0.14em] text-indigo uppercase">
            {p.popular}
          </p>
          <h2 className="font-display text-lg font-bold">{copy.editionName}</h2>
          <p className="mt-3">
            <span className="font-display text-3xl font-bold text-indigo">{edition.product.price}</span>
          </p>
          <p className="mt-1 text-xs text-ink-faint">{copy.editionUnit}</p>
          <ul className="mt-5 space-y-2.5">
            {copy.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
                <Icon name="check" size={15} className="mt-0.5 shrink-0 text-celadon" />
                {f}
              </li>
            ))}
          </ul>
          <EditionCheckoutButton
            locale={locale}
            source="pricing"
            enabled={SITE_CAPABILITIES.tripEditionCheckout}
            className="mt-6 block w-full rounded-[8px] border-0 bg-indigo px-5 py-2.5 text-center text-sm font-bold text-white hover:bg-indigo-deep"
          >
            {copy.cta} →
          </EditionCheckoutButton>
        </section>
      </div>

      <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-ink-faint">
        {p.checkoutNote}
      </p>

      <section className="mx-auto mt-10 max-w-2xl rounded-[8px] bg-band p-6">
        <h2 className="font-display text-base font-bold">{copy.refundTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{copy.refund}</p>
        <Link
          href={l(locale, "/terms")}
          className="mt-3 inline-block text-sm font-semibold text-indigo hover:underline"
        >
          {p.termsLink} →
        </Link>
        <p className="mt-4 border-t border-line pt-4 text-sm text-ink-soft">
          {p.supportLabel}{" "}
          <a
            href={`mailto:${SITE.contactEmail}`}
            className="font-semibold text-indigo hover:underline"
          >
            {SITE.contactEmail}
          </a>
        </p>
      </section>
    </div>
  );
}
