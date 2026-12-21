import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE } from "./i18n/config";

export function proxy(request: NextRequest) {
  const destination = request.nextUrl.clone();
  destination.pathname = `/${DEFAULT_LOCALE}`;
  return NextResponse.redirect(destination, 308);
}

export const config = { matcher: ["/"] };
