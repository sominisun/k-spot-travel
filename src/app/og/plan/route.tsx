import { NextRequest } from "next/server";
import { allShows } from "@/lib/data";
import { ogCard } from "@/lib/og-card";

export const runtime = "nodejs";

// Share card for a My Korea Lens result: "?shows=slug,slug,slug".
// Show slugs are validated against the catalog — no free-text injection.
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const titles = (q.get("shows") ?? "")
    .split(",")
    .map((s) => allShows.find((x) => x.slug === s.trim())?.title)
    .filter((x): x is string => Boolean(x))
    .slice(0, 3);

  const list = titles.length ? titles.join(" · ") : "my watchlist";
  return ogCard({
    kicker: "MY KOREA LENS",
    title: "The Korea your watchlist keeps choosing",
    sub: `Built from ${list} — one shared travel direction, explained with visible editorial tags.`,
  });
}
