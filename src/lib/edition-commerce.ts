import crypto from "node:crypto";

export const OLD_SEOUL_EDITION_SLUG = "old-seoul-on-screen";
export const OLD_SEOUL_PDF_FILENAME = "old-seoul-on-screen-trip-edition-v1.0.pdf";

const ACCESS_TTL_SECONDS = 400 * 24 * 60 * 60;

type CheckoutShape = {
  id?: string;
  status?: string;
  product?: string | { id?: string };
  order?: { id?: string; status?: string } | string | null;
};

export type EditionCheckoutConfirmation =
  | { ok: true; checkoutId: string; orderId: string; mode: "local" | "creem" }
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

  if (apiKey && productId) {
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
        metadata: { edition: OLD_SEOUL_EDITION_SLUG },
      }),
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`Creem checkout failed (${response.status})`);
    const checkout = (await response.json()) as { checkout_url?: string };
    if (!checkout.checkout_url) throw new Error("Creem did not return a checkout URL");
    return { checkoutUrl: checkout.checkout_url, mode: "creem" as const };
  }

  if (process.env.NODE_ENV === "development") {
    const checkoutId = `local_${crypto.randomUUID()}`;
    const url = new URL(`/${locale}/editions/${OLD_SEOUL_EDITION_SLUG}/success`, origin);
    url.searchParams.set("checkout_id", checkoutId);
    url.searchParams.set("order_id", `order_${checkoutId}`);
    url.searchParams.set("product_id", "local_old_seoul");
    url.searchParams.set("mode", "local");
    if (gaDebug) url.searchParams.set("ga_debug", "1");
    return { checkoutUrl: url.toString(), mode: "local" as const };
  }

  throw new Error("Edition checkout is not configured");
}

export async function confirmEditionCheckout(
  checkoutId: string | undefined,
  mode: string | undefined,
): Promise<EditionCheckoutConfirmation> {
  if (!checkoutId) return { ok: false, reason: "missing" };

  if (process.env.NODE_ENV === "development" && mode === "local" && checkoutId.startsWith("local_")) {
    return { ok: true, checkoutId, orderId: `order_${checkoutId}`, mode: "local" };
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
    });
    if (!response.ok) return { ok: false, reason: "provider-error" };
    const checkout = (await response.json()) as CheckoutShape;
    if (productIdOf(checkout) !== expectedProductId) return { ok: false, reason: "wrong-product" };
    const paid = checkout.status === "completed" || (typeof checkout.order === "object" && checkout.order?.status === "paid");
    if (!paid) return { ok: false, reason: "not-paid" };
    const orderId = typeof checkout.order === "object" ? checkout.order?.id : checkout.order;
    return { ok: true, checkoutId, orderId: orderId || checkoutId, mode: "creem" };
  } catch {
    return { ok: false, reason: "provider-error" };
  }
}

export function issueEditionAccessToken(checkoutId: string) {
  const secret = accessSecret();
  if (!secret) return "";
  const payload = Buffer.from(JSON.stringify({
    edition: OLD_SEOUL_EDITION_SLUG,
    checkoutId,
    exp: Math.floor(Date.now() / 1000) + ACCESS_TTL_SECONDS,
  })).toString("base64url");
  const signature = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function verifyEditionAccessToken(token: string | null) {
  const secret = accessSecret();
  if (!secret || !token) return false;
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return false;
  const expected = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      edition?: string;
      checkoutId?: string;
      exp?: number;
    };
    return decoded.edition === OLD_SEOUL_EDITION_SLUG && Boolean(decoded.checkoutId) &&
      typeof decoded.exp === "number" && decoded.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}
