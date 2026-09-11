import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import {
  OLD_SEOUL_PDF_FILENAME,
  verifyEditionAccessToken,
} from "@/lib/edition-commerce";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  if (!verifyEditionAccessToken(request.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "valid-purchase-required" }, { status: 403 });
  }

  try {
    const pdf = await readFile(path.join(process.cwd(), "output", "pdf", OLD_SEOUL_PDF_FILENAME));
    return new NextResponse(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${OLD_SEOUL_PDF_FILENAME}"`,
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch (error) {
    console.error("Edition PDF delivery failed", error);
    return NextResponse.json({ error: "edition-file-unavailable" }, { status: 500 });
  }
}
