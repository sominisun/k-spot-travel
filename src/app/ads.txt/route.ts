import { adsTxt } from "@/lib/adsense-config";

export const dynamic = "force-dynamic";
export function GET() {
  const body = adsTxt(process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "");
  return new Response(body ?? "Publisher ID is not configured.\n", {
    status: body ? 200 : 404,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}
