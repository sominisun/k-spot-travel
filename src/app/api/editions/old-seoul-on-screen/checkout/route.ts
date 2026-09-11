import { NextRequest, NextResponse } from "next/server";
import { createEditionCheckout } from "@/lib/edition-commerce";
import { isLocale } from "@/i18n/config";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let locale = "en";
  try {
    const body = (await request.json()) as { locale?: string };
    if (body.locale && isLocale(body.locale)) locale = body.locale;
  } catch {
    // Locale is optional; checkout can safely continue in English.
  }

  try {
    const origin = process.env.NODE_ENV === "development"
      ? request.nextUrl.origin
      : new URL(SITE.url).origin;
    const checkout = await createEditionCheckout(origin, locale);
    return NextResponse.json({ ok: true, ...checkout });
  } catch (error) {
    console.error("Edition checkout creation failed", error);
    return NextResponse.json({ ok: false, error: "checkout-unavailable" }, { status: 503 });
  }
}
