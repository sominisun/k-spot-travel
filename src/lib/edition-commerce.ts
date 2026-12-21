import crypto from "node:crypto";
import { access } from "node:fs/promises";
import path from "node:path";
import { isLocale } from "@/i18n/config";
import { EDITION_PDF_FILES } from "@/data/edition-pdf-files";
import edition from "@/data/old-seoul-edition.json";

export const OLD_SEOUL_EDITION_SLUG = "old-seoul-on-screen";
export const OLD_SEOUL_PDF_FILENAME = EDITION_PDF_FILES.en;

const ACCESS_TTL_SECONDS = 400 * 24 * 60 * 60;

type CheckoutShape = {
  id?: string;
  status?: string;
  mode?: "test" | "prod";
  product?: string | { id?: string };
  order?: { id?: string; status?: string; amount_paid?: number; tax_amount?: number; currency?: string; transaction?: string | { id?: string } } | string | null;
};

export type EditionCheckoutConfirmation =
  | { ok: true; checkoutId: string; orderId: string; mode: "local" | "creem"; testMode: boolean; value: number; tax: number; currency: string }
  | { ok: false; reason: "missing" | "not-configured" | "not-paid" | "wrong-product" | "provider-error" };

function creemBaseUrl() {
  return process.env.CREEM_TEST_MODE === "1"
    ? "https://test-api.creem.io"
    : "https://api.creem.io";
}

function productIdOf(checkout: CheckoutShape) {
  return typeof checkout.product === "string" ? checkout.product : checkout.product?.id;
}

function accessSecret() {
  const configured = process.env.EDITION_ACCESS_SECRET;
  if (configured) return configured;
  return process.env.NODE_ENV === "development" ? "kspot-gate5-local-edition-demo" : "";
}

export function editionCommerceConfigured() {
  return Boolean(process.env.CREEM_API_KEY && process.env.CREEM_EDITION_PRODUCT_ID && accessSecret());
}

export async function createEditionCheckout(origin: string, locale: string, gaDebug = false) {
  const apiKey = process.env.CREEM_API_KEY;
  const productId = process.env.CREEM_EDITION_PRODUCT_ID;

  if (!isLocale(locale)) throw new Error("Unsupported edition language");
  await Promise.all(Object.values(EDITION_PDF_FILES).map(file => access(path.join(process.cwd(), "output", "pdf", file))));

  if (apiKey && productId && accessSecret()) {
    const productUrl = new URL(`${creemBaseUrl()}/v1/products`);
    productUrl.searchParams.set("product_id", productId);
    const productResponse = await fetch(productUrl, { headers: { "x-api-key": apiKey }, cache: "no-store", signal: AbortSignal.timeout(15000) });
    if (!productResponse.ok) throw new Error("Edition product could not be checked");
    const product = await productResponse.json();
    const expectedPrice = Math.round(Number(edition.product.price.replace("$", "")) * 100);
    if (product.price !== expectedPrice || product.currency !== "USD" || product.billing_type !== "onetime" || product.status !== "active") {
      throw new Error("Edition price or availability does not match the store");
    }
    const successUrl = new URL(`/${locale}/editions/${OLD_SEOUL_EDITION_SLUG}/success`, origin);
    if (gaDebug) successUrl.searchParams.set("ga_debug", "1");
    const response = await fetch(`${creemBaseUrl()}/v1/checkouts`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": apiKey },
      body: JSON.stringify({
        product_id: productId,
        request_id: `kspot-${crypto.randomUUID()}`,
        units: 1,
        success_url: successUrl.toString(),
        metadata: { edition: OLD_SEOUL_EDITION_SLUG, pdf_locale: locale },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`Creem checkout failed (${response.status})`);
    const checkout = (await response.json()) as { checkout_url?: string };
    if (!checkout.checkout_url) throw new Error("Creem did not return a checkout URL");
    return { checkoutUrl: checkout.checkout_url, mode: "creem" as const, testMode: process.env.CREEM_TEST_MODE === "1" };
  }

  if (process.env.NODE_ENV === "development" && !apiKey && !productId) {
    const checkoutId = `local_${crypto.randomUUID()}`;
    const url = new URL(`/${locale}/editions/${OLD_SEOUL_EDITION_SLUG}/success`, origin);
    url.searchParams.set("checkout_id", checkoutId);
    url.searchParams.set("order_id", `order_${checkoutId}`);
    url.searchParams.set("product_id", "local_old_seoul");
    url.searchParams.set("mode", "local");
    if (gaDebug) url.searchParams.set("ga_debug", "1");
    return { checkoutUrl: url.toString(), mode: "local" as const, testMode: true };
  }

  throw new Error("Edition checkout is not configured");
}

export async function confirmEditionCheckout(
  checkoutId: string | undefined,
  mode: string | undefined,
): Promise<EditionCheckoutConfirmation> {
  if (!checkoutId) return { ok: false, reason: "missing" };

  if (process.env.NODE_ENV === "development" && mode === "local" && checkoutId.startsWith("local_")) {
    return { ok: true, checkoutId, orderId: `order_${checkoutId}`, mode: "local", testMode: true, value: 0, tax: 0, currency: "USD" };
  }

  const apiKey = process.env.CREEM_API_KEY;
  const expectedProductId = process.env.CREEM_EDITION_PRODUCT_ID;
  if (!apiKey || !expectedProductId || !accessSecret()) {
    return { ok: false, reason: "not-configured" };
  }

  try {
    const url = new URL(`${creemBaseUrl()}/v1/checkouts`);
    url.searchParams.set("checkout_id", checkoutId);
    const response = await fetch(url, {
      headers: { "x-api-key": apiKey },
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return { ok: false, reason: "provider-error" };
    const checkout = (await response.json()) as CheckoutShape;
    if (checkout.id !== checkoutId) return { ok: false, reason: "provider-error" };
    if (productIdOf(checkout) !== expectedProductId) return { ok: false, reason: "wrong-product" };
    const order = typeof checkout.order === "object" ? checkout.order : null;
    if (checkout.status !== "completed" || order?.status !== "paid") return { ok: false, reason: "not-paid" };
    const amount = order.amount_paid;
    const tax = order.tax_amount ?? 0;
    if (!order.id || order.currency !== "USD" || typeof amount !== "number" || !Number.isSafeInteger(amount) ||
        !Number.isSafeInteger(tax) || tax < 0 || amount < tax) return { ok: false, reason: "provider-error" };
    const transactionId = typeof order.transaction === "string" ? order.transaction : order.transaction?.id;
    if (!transactionId) return { ok: false, reason: "provider-error" };
    const transactionUrl = new URL(`${creemBaseUrl()}/v1/transactions`);
    transactionUrl.searchParams.set("transaction_id", transactionId);
    const transactionResponse = await fetch(transactionUrl, {
      headers: { "x-api-key": apiKey }, cache: "no-store", signal: AbortSignal.timeout(15000),
    });
    if (!transactionResponse.ok) return { ok: false, reason: "provider-error" };
    const transaction = await transactionResponse.json();
    if (transaction.id !== transactionId || transaction.order !== order.id) return { ok: false, reason: "provider-error" };
    if (transaction.status !== "paid" || (transaction.refunded_amount > 0 && transaction.refunded_amount >= amount)) {
      return { ok: false, reason: "not-paid" };
    }
    const testMode = process.env.CREEM_TEST_MODE === "1";
    if (checkout.mode !== (testMode ? "test" : "prod")) return { ok: false, reason: "provider-error" };
    return { ok: true, checkoutId, orderId: order.id, mode: "creem", testMode, value: (amount - tax) / 100, tax: tax / 100, currency: order.currency };
  } catch {
    return { ok: false, reason: "provider-error" };
  }
}

export function issueEditionAccessToken(checkoutId: string, mode: "local" | "creem" = "creem") {
  const secret = accessSecret();
  if (!secret) return "";
  const payload = Buffer.from(JSON.stringify({
    edition: OLD_SEOUL_EDITION_SLUG,
    checkoutId,
    mode,
    exp: Math.floor(Date.now() / 1000) + ACCESS_TTL_SECONDS,
  })).toString("base64url");
  const signature = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function readEditionAccessToken(token: string | null) {
  const secret = accessSecret();
  if (!secret || !token) return null;
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return null;
  const expected = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      edition?: string;
      checkoutId?: string;
      mode?: "local" | "creem";
      exp?: number;
    };
    if (decoded.edition !== OLD_SEOUL_EDITION_SLUG || typeof decoded.checkoutId !== "string" || !decoded.checkoutId ||
      typeof decoded.exp !== "number" || decoded.exp <= Math.floor(Date.now() / 1000)) return null;
    return { checkoutId: decoded.checkoutId, mode: decoded.mode ?? "creem" };
  } catch {
    return null;
  }
}

export function verifyEditionAccessToken(token: string | null) {
  return readEditionAccessToken(token) !== null;
}
