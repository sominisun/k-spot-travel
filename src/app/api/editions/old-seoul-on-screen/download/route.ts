import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { isLocale } from "@/i18n/config";
import { EDITION_PDF_FILES } from "@/data/edition-pdf-files";
import {
  readEditionAccessToken,
  confirmEditionCheckout,
} from "@/lib/edition-commerce";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const access = readEditionAccessToken(request.nextUrl.searchParams.get("token"));
  if (!access) {
    return NextResponse.json({ error: "valid-purchase-required" }, { status: 403, headers: { "Cache-Control": "private, no-store" } });
  }

  const locale = request.nextUrl.searchParams.get("locale") ?? "en";
  if (!isLocale(locale)) {
    return NextResponse.json({ error: "unsupported-pdf-language" }, { status: 400, headers: { "Cache-Control": "private, no-store" } });
  }
  const filename = EDITION_PDF_FILES[locale];

  const confirmation = await confirmEditionCheckout(access.checkoutId, access.mode);
  if (!confirmation.ok) {
    return NextResponse.json({ error: "payment-recheck-required" }, { status: confirmation.reason === "provider-error" ? 503 : 403, headers: { "Cache-Control": "private, no-store" } });
  }

  try {
    const pdf = await readFile(path.join(process.cwd(), "output", "pdf", filename));
    return new NextResponse(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex, nofollow",
        "Referrer-Policy": "no-referrer",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Edition PDF delivery failed", error);
    return NextResponse.json({ error: "edition-file-unavailable" }, { status: 500, headers: { "Cache-Control": "private, no-store" } });
  }
}
