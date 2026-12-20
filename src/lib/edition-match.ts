import type { KoreaLensPace, KoreaLensRegion, KoreaLensTheme } from "@/data/korea-lens-profiles";

export type EditionPreference = "open" | "short" | "full-day";

// This edition combines heritage, a market and a full day of walking in Seoul.
export function matchesOldSeoulEdition(input: {
  region: KoreaLensRegion;
  theme: KoreaLensTheme;
  pace: KoreaLensPace;
  time: EditionPreference;
}) {
  return input.region === "seoul" && input.time !== "short" &&
    ["city", "heritage", "food", "craft", "nostalgia", "community", "work", "society"].includes(input.theme) &&
    (input.pace !== "slow" || input.time === "full-day");
}
