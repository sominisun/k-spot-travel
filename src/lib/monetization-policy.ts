// Manual placements only. Keep AdSense Auto ads disabled in the account.
const REVIEWED_GUIDES = new Set(["hanbok-rental-palace-day", "dmz-tour-guide", "han-river-picnic", "jeonju-hanok-day-trip", "busan-set-jetting", "seoul-after-dark", "how-to-plan-kdrama-trip", "seoul-neighborhoods-for-fans", "jjimjilbang-first-timer", "kpop-concert-tickets", "best-time-to-visit-korea", "filming-location-photo-etiquette", "kbeauty-shopping-seoul", "kdrama-food-bucket-list", "korea-travel-etiquette", "booking-restaurants-catchtable", "money-cards-tax-refund", "sim-esim-apps", "tmoney-and-subway", "airport-to-seoul"]);
export function contentPath(pathname: string) {
  const match = /^\/(en|ko|ja|zh|zh-hant|es)\/guide\/([a-z0-9-]+)\/?$/.exec(pathname);
  return Boolean(match && REVIEWED_GUIDES.has(match[2]));
}
