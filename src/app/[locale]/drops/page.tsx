import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { l } from "@/i18n/config";
import { localeParams, resolveLocale } from "@/lib/page-utils";

export const metadata: Metadata = { robots: { index: false, follow: true } };

export function generateStaticParams() {
  return localeParams();
}

export default async function DropsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await resolveLocale(params);
  redirect(l(locale, "/guide"));
}
