import { SITE } from "@/lib/site";

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 155;
const BRAND_SUFFIX = ` · ${SITE.name}`;

/** Drops the site-name suffix when it would push the title past what a search result shows. */
export function fitTitle(title: string): string | { absolute: string } {
  return title.length + BRAND_SUFFIX.length > TITLE_MAX || title.includes(SITE.name) ? { absolute: title } : title;
}

/** The first candidate that fits a search-result title; the last one is the fallback. */
export function firstFit(...candidates: string[]): string {
  return candidates.find((candidate) => candidate.length <= TITLE_MAX) ?? candidates[candidates.length - 1];
}

/** Keeps whole sentences up to the limit; a single long sentence is cut at a word and marked. */
export function fitDescription(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= DESCRIPTION_MAX) return clean;
  let kept = "";
  for (const sentence of clean.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? []) {
    if ((kept + sentence).trim().length > DESCRIPTION_MAX) break;
    kept += sentence;
  }
  if (kept.trim().length >= 70) return kept.trim();
  const cut = clean.slice(0, DESCRIPTION_MAX - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—-]+$/, "")}…`;
}

/** English search titles for section pages; the on-page heading stays as written in the dictionary. */
export const SECTION_SEO_TITLES: Record<string, string> = {
  "/shows": "K-Drama Filming Locations in Korea by Title",
  "/spots": "Korea Filming Locations and Places by Region",
  "/map": "Map of K-Drama Filming Locations in Korea",
  "/routes": "Korea Itineraries Inspired by K-Dramas",
  "/editions": "Trip Editions: Downloadable Korea Day Guides",
  "/food": "Restaurants in Korea: How to Get a Table",
  "/guide": "Korea Travel Essentials: Transport, Money, Apps",
  "/planner": "My Korea Lens: Match Your Watchlist to a Korea Trip",
  "/pricing": "Pricing: Free My Korea Lens and Trip Edition",
  "/beauty": "K-Beauty Shortlist: A First Olive Young Basket",
  "/quiz": "Quiz: Which K-Drama Should Shape Your Korea Trip?",
  "/about": "About K-SPOT Travel: Editor, Sources and Method",
  "/contact": "Contact the Editor",
};

/** English search titles for guides whose headline is longer than a search result shows. */
export const GUIDE_SEO_TITLES: Record<string, string> = {
  "seoul-after-dark": "Seoul at Night: Closing Times and the Last Train Home",
  "busan-set-jetting": "Fight for My Way in Busan: Visiting the Namil Bar Set",
  "jeonju-hanok-day-trip": "Jeonju Day Trip from Seoul: Hanbyeok Tunnel and Trains",
  "han-river-picnic": "Han River Picnic: Tent Season, Delivery Zones, Stations",
  "dmz-tour-guide": "DMZ Tour from Seoul: Imjingak Tickets and Passport Rules",
  "hanbok-rental-palace-day": "Hanbok Rental in Seoul: Prices and Free Palace Entry Rules",
  "filming-location-photo-etiquette": "Photo Rules at Korean Filming Locations",
  "seoul-neighborhoods-for-fans": "Where to Stay in Seoul: Choose by Subway and Airport Line",
  "korea-travel-etiquette": "Korea Travel Etiquette: Subway Seats, Tipping and Fines",
  "jjimjilbang-first-timer": "First Jjimjilbang Visit: What the Ticket Covers",
  "kpop-concert-tickets": "K-pop Concert Tickets in Korea: Where to Buy and How to Book",
  "best-time-to-visit-korea": "Best Time to Visit Korea: Choose Your Season",
  "kbeauty-shopping-seoul": "K-Beauty Shopping in Seoul: Compare the Basket",
  "kdrama-food-bucket-list": "K-Drama Foods to Eat in Korea: Restaurants and Prices",
  "how-to-plan-kdrama-trip": "How to Plan a K-Drama Day in Korea You Can Finish",
  "booking-restaurants-catchtable": "Restaurant Reservations in Korea: What to Check First",
  "money-cards-tax-refund": "Money in Korea: Cards, Cash and Tax Refunds",
  "sim-esim-apps": "Korea SIM vs eSIM: Prices and Where to Buy",
  "tmoney-and-subway": "T-money Card and Seoul Subway: How to Buy, Charge and Ride",
  "airport-to-seoul": "Incheon Airport to Seoul: AREX, Bus or Taxi and Prices",
};

/** BreadcrumbList for the trail a detail page already shows: Home, its section, the page itself. */
export function breadcrumbLd(locale: string, trail: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", ""] as [string, string], ...trail].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE.url}/${locale}${path}`,
    })),
  };
}

export const PUBLISHER_LD = { "@type": "Organization", name: SITE.name, url: SITE.url, logo: `${SITE.url}/kspot-seal.png` };

/** WebPage with its breadcrumb, for pages that have no more specific type. */
export function webPageLd(locale: string, name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    url: `${SITE.url}/${locale}${path}`,
    inLanguage: locale,
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
    publisher: PUBLISHER_LD,
    breadcrumb: breadcrumbLd(locale, [[name, path]]),
  };
}

/** CollectionPage for a section list: every detail page it links to, in the order the catalog holds them. */
export function collectionLd(locale: string, name: string, path: string, items: [name: string, slug: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    url: `${SITE.url}/${locale}${path}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map(([itemName, slug], index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: itemName,
        url: `${SITE.url}/${locale}${path}/${slug}`,
      })),
    },
  };
}
