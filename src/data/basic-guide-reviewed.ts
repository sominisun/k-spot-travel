import expanded from "./moving-pachinko-visits.json";
import { applyPlaceDecisionReview } from "./place-decision-review";
import { getBasicTravel } from "./basic-visit-travel";
import review from "./basic-guide-review.json";
import type { Show, Spot } from "@/lib/types";

export function reviewedShow(show: Show): Show {
  const edit = review.reviews.find((item) => item.slug === show.slug);
  return edit ? {
    ...show, whyVisit: edit.whyVisit, filmingSpots: edit.filmingSpots,
    ...(show.slug === "king-the-land" ? { synopsis: "A hotelier and a hotel heir find love across class and workplace expectations. The fictional King Hotel combines several real settings; each venue has separate visitor conditions." } : {}),
  } : show;
}
function sources(ids: string[]) { return review.sources.filter(source => ids.includes(source.id)); }
export const REVIEWED_NEW_SPOTS: Spot[] = [
  {
    slug: "sewoon-cheonggye", name: "Sewoon Cheonggye (Geumga Plaza)", koreanName: "세운청계상가",
    type: "landmark", region: "seoul", area: "Jung-gu, Seoul", address: "160 Cheonggyecheon-ro, Jung-gu, Seoul",
    description: "Visit Seoul identifies this working commercial building as Vincenzo’s Geumga Plaza. The wider Sewoon complex and its other rooftops are separate places.",
    howToGet: "Visit Seoul lists Euljiro 4-ga Station, Lines 2 and 5, Exit 3, about 320 m away. Navigate to 세운청계상가, 160 Cheonggyecheon-ro. The pin marks the building, not a confirmed door.",
    hours: "Public exterior subject to local access. Interior businesses and terraces have their own hours.", admission: "No tour or interior access included in this free guide.",
    tips: ["Keep shop entrances and deliveries clear.", "Do not assume a filming room or rooftop is open.", "Short visit: return to Euljiro 4-ga instead of adding the market."],
    mapQuery: "세운청계상가 서울 중구 청계천로 160", checkedAt: review.checkedAt, sources: sources(["vincenzo-building", "vincenzo-seoul"]),
  },
  {
    slug: "sunshine-studio", name: "Sunshine Studio", koreanName: "선샤인스튜디오", type: "studio", region: "chungcheong", area: "Nonsan, Chungcheongnam-do",
    address: "90 Bonghwang-ro, Yeonmu-eup, Nonsan-si, Chungcheongnam-do",
    description: "A public period set that KTO connects with Pachinko and Mr. Sunshine. A venue-level production link does not establish exact scenes or guarantee access during filming.",
    howToGet: "Arrange a local transfer from your Nonsan arrival point and its return before departure. Navigate to the official visitor destination, not a guessed set entrance.",
    hours: expanded.en.pachinko.placeCopy[0].hours,
    admission: "KTO lists adult KRW 10,000; recheck current admission.", tips: ["Allow 1–2 hours on site; intercity travel is extra.", "Check production restrictions before a long journey.", "Nonsan is a separate visit from Busan or Andong."],
    mapQuery: "선샤인스튜디오 논산", checkedAt: review.checkedAt, sources: sources(["pachinko-studio", "sunshine-operator", "sunshine-city"]),
  },
];
const PATCHES: Record<string, Partial<Spot>> = {
  "nami-island": {
    description: "A river island associated with Winter Sonata, with tree-lined walks and visitor facilities. Give the island time for a meal and a planned ferry return; it is a separate outing from Yongpyong.",
    hours: "KTO lists 08:00–21:00. Ferry intervals and seasonal hours vary; confirm the final return sailing on arrival.",
    admission: "KTO lists regular admission KRW 19,000 including ferry fare; local transfers, meals and activities extra.",
    howToGet: "Train to Gapyeong, then a local bus or taxi to the mainland Nami Island wharf. Buy admission and take the ferry. Save your return connection before boarding; the island pin is not the mainland wharf.",
    tips: ["Use the current visitor map for the tree lanes and drama photo points.", "Allow 3–4 hours on the island with a meal; Seoul and wharf transfers extra.", "Confirm the last suitable ferry and return train before walking.", "Keep Yongpyong for a separate trip."],
    sources: sources(["nami-visitor", "nami-operator", "nami-screen"]),
  },
  "sewoon-sangga": { name: "Sewoon Sangga", description: "A working commercial complex. Vincenzo’s Geumga Plaza is the separate Sewoon Cheonggye building at 160 Cheonggyecheon-ro; use that place record for the filming-location visit.", sources: sources(["vincenzo-building"]), howToGet: "Jongno 3-ga Station, Lines 1/3/5, Exit 12 is an approach to the wider Sewoon complex. Check directions to the specific building you intend to visit.", tips: ["Keep shop entrances and deliveries clear.", "Rooftops and interiors have separate access rules; follow current signs.", "For Vincenzo’s Geumga Plaza, open the separate Sewoon Cheonggye place card."] },
  "common-ground-seoul": { description: "A container shopping complex in Gwangjin-gu. Its former Vincenzo scene attribution is withheld pending reliable evidence." },
  "hahoe-village": { description: "A historic inhabited village in Andong. Its former Pachinko scene attribution is withheld pending reliable evidence; visit for its heritage, not an unconfirmed scene." },
  taejongdae: { description: "A coastal park on Busan’s Yeongdo. Its former Pachinko scene attribution is withheld pending reliable scene-level evidence.", tips: ["Use only open, signed coastal paths; do not cross barriers to reach rocks.", "This is a coastal park visit, not a confirmed Pachinko scene stop.", "Check the return bus and current Danubi service before entering the park."] },
  "yongnidan-gil": { description: "A food neighborhood recommended in Visit Seoul’s Moving feature. It provides Yongsan context, not the confirmed Wonhyo Apartment filming site.", howToGet: "Sinyongsan Station serves Line 4; Samgakji serves Lines 4 and 6. Check a walking route to your chosen business before choosing an exit.", sources: sources(["moving-seoul"]) },
  "dongdaemun-market": { description: "A working market area that Visit Seoul links with Moving’s Lee Jae-man waiting for his son. Businesses and visitor access can change.", tips: ["Check individual business hours before a daytime visit.", "Not every section is a food market or a filming stall.", "Bulgwangcheon is a separate neighborhood option, not the next walking stop."], sources: sources(["moving-seoul"]) },
  "paradise-city-incheon": { description: "A resort connected by KTO to Single’s Inferno and King the Land’s anniversary celebration. Rooms, spas and event spaces have different access rules; a screen connection does not grant entry.", sources: sources(["king-hotels", "inferno-resort", "paradise-operator"]) },
};
// Also applied after legacy translations to prevent superseded facts from returning.
export function reviewedSpot(spot: Spot): Spot {
  const patch = PATCHES[spot.slug];
  const updated = patch ? { ...spot, ...patch, checkedAt: review.checkedAt } : spot;
  const slug = spot.slug === "nami-island" ? "winter-sonata" : spot.slug === "sewoon-cheonggye" ? "vincenzo" : spot.slug === "sunshine-studio" ? "pachinko" : ["dongdaemun-market", "bulgwangcheon-stream"].includes(spot.slug) ? "moving" : undefined;
  if (!slug) return applyPlaceDecisionReview(updated, "en");
  const index = spot.slug === "bulgwangcheon-stream" ? 1 : 0;
  const newCopy = slug === "moving" || slug === "pachinko" ? expanded.en[slug] : undefined;
  const travel = getBasicTravel(slug, "en", index === 1 ? "stream-return" : undefined)!;
  const visit = review.reviews.find(item => item.slug === slug)!;
  return { ...updated,
    ...(newCopy ? { name: newCopy.names[index], description: newCopy.placeCopy[index].screen, hours: newCopy.placeCopy[index].hours } : {}),
    ...(spot.slug === "dongdaemun-market" ? { address: "266 Jong-ro, Jongno-gu, Seoul", mapQuery: "동대문종합시장 서울 종로 266" } : {}),
    ...(spot.slug === "bulgwangcheon-stream" ? { mapQuery: "불광천 응암역" } : {}),
    admission: visit.cost, howToGet: travel.outbound,
    tips: [travel.return, travel.allowance, visit.planB, visit.limit], sources: sources(visit.sourceIds), checkedAt: review.checkedAt };
}
