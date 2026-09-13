import { NextRequest, NextResponse } from "next/server";
import { createEditionCheckout } from "@/lib/edition-commerce";
import { isLocale } from "@/i18n/config";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";

function checkoutOrigin(request: NextRequest) {
  if (process.env.NODE_ENV === "development") return request.nextUrl.origin;
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return new URL(SITE.url).origin;
}

export async function POST(request: NextRequest) {
  let locale = "en";
  let gaDebug = false;
  try {
    const body = (await request.json()) as { locale?: string; gaDebug?: boolean };
    if (body.locale && isLocale(body.locale)) locale = body.locale;
    gaDebug = body.gaDebug === true;
  } catch {
    // Locale is optional; checkout can safely continue in English.
  }

  try {
    const origin = checkoutOrigin(request);
    const checkout = await createEditionCheckout(origin, locale, gaDebug);
    return NextResponse.json({ ok: true, ...checkout });
  } catch (error) {
    console.error("Edition checkout creation failed", error);
    return NextResponse.json({ ok: false, error: "checkout-unavailable" }, { status: 503 });
  }
}
