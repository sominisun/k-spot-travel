import { restaurantReview } from "@/data/restaurant-review";
import copy from "@/data/l10n/route-review.json";
import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from "@/i18n/config";
import type { TravelRoute, Spot } from "./types";

export type RouteCopyKey = keyof typeof copy;
export const ROUTE_EDITED_AT = "2026-10-01";
export function routeCopy(key: RouteCopyKey, locale: Locale): string {
  return locale === "zh-hant" ? taiwanCopy(copy[key].zh) : copy[key][locale];
}
const KEYS: Record<string, [RouteCopyKey, RouteCopyKey]> = {
  "seoul-kdrama-classics": ["classicSummary", "classicTip"],
  "seoul-trending-now": ["trendingSummary", "trendingTip"],
  "jeju-tangerines-trail": ["jejuSummary", "jejuTip"],
  "jeju-healing-dramas": ["healingSummary", "healingTip"],
  "foodie-seoul-culinary-class-wars": ["foodSummary", "foodTip"],
  "suwon-and-gapyeong-day-trips": ["daytripSummary", "daytripTip"],
  "gangwon-goblin-coast": ["gangwonSummary", "gangwonTip"],
  "first-timer-everything": ["firstSummary", "firstTip"],
};
const NOTE_KEYS: Record<string, RouteCopyKey> = {
  meal: "mealNote", bookedMeal: "bookedMealNote", orchard: "orchardNote",
  return: "returnNote", shopping: "shoppingNote", coast: "coastNote",
};

export function reviewRoute(route: TravelRoute, locale: Locale, localizedSpot: (slug: string) => Spot | undefined): TravelRoute {
  const keys = KEYS[route.slug];
  if (!keys) return route;
  return {
    ...route,
    tagline: routeCopy(keys[0], locale),
    tips: [routeCopy(keys[1], locale)],
    dayPlans: route.dayPlans.map(day => ({
      ...day,
      theme: route.slug === "jeju-tangerines-trail" && day.day === 1 ? routeCopy("westTheme", locale)
        : route.slug === "foodie-seoul-culinary-class-wars" && day.day > 1 ? routeCopy(day.day === 2 ? "foodDay2" : "foodDay3", locale) : day.theme,
      stops: day.stops.map(stop => {
        if (stop.restaurantSlug) {
          const restaurant = restaurantReview(stop.restaurantSlug, locale);
          return { ...stop, title: restaurant.name, note: `${restaurant.bookingMethod} ${restaurant.price}` };
        }
        const spot = stop.spotSlug ? localizedSpot(stop.spotSlug) : undefined;
        if (spot) return { ...stop, note: spot.description };
        if (stop.noteKey && NOTE_KEYS[stop.noteKey]) return {
          ...stop,
          title: routeCopy(stop.noteKey as RouteCopyKey, locale) + (stop.candidate ? ` · ${stop.candidate}` : ""),
          note: routeCopy(NOTE_KEYS[stop.noteKey], locale),
        };
        return stop;
      }),
    })),
  };
}

export function routeLegUrl(origin: string, destination: string): string {
  const params = new URLSearchParams({ api: "1", origin, destination, travelmode: "transit" });
  return `https://www.google.com/maps/dir/?${params}`;
}
