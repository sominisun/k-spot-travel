import type { Locale } from '@/i18n/config';
import type { TravelRoute } from './types';
import { allRoutes, getSpot, restaurantsInRegion } from './data';
import { lSpot } from './localize';
import { restaurantReview } from '@/data/restaurant-review';
import { placeDirectionsAvailable } from '@/data/place-decision-review';

export function routesWithRestaurant(slug: string) {
  return allRoutes.filter(route => route.dayPlans.some(day => day.stops.some(stop => stop.restaurantSlug === slug)));
}

// Places that share a route day with the restaurant, in route order.
export function placesForRestaurant(slug: string) {
  if (slug === 'gwangjang-bindaetteok-alley') return ['gwangjang-market', 'sewoon-cheonggye'];
  return [...new Set(allRoutes.flatMap(route => route.dayPlans
    .filter(day => day.stops.some(stop => stop.restaurantSlug === slug))
    .flatMap(day => day.stops.flatMap(stop => stop.spotSlug && placeDirectionsAvailable(stop.spotSlug) && getSpot(stop.spotSlug) ? [stop.spotSlug] : []))))].slice(0, 4);
}

export function diningForSpot(slug: string, region: string) {
  const sameDay = new Set(allRoutes.flatMap(route => route.dayPlans
    .filter(day => day.stops.some(stop => stop.spotSlug === slug))
    .flatMap(day => day.stops.flatMap(stop => stop.restaurantSlug ? [stop.restaurantSlug] : []))));
  const available = restaurantsInRegion(region)
    .filter(restaurant => restaurantReview(restaurant.slug, 'en').mode !== 'hold' && restaurant.slug !== 'toledo-pasta-bar');
  const onRoute = available.filter(restaurant => sameDay.has(restaurant.slug));
  return (onRoute.length ? onRoute : available).slice(0, 2);
}

// A query can identify a restaurant without inventing a map coordinate for it.
export function routeNavigationStops(day: TravelRoute['dayPlans'][number], locale: Locale) {
  return day.stops.flatMap(stop => {
    if (stop.restaurantSlug) {
      const restaurant = restaurantReview(stop.restaurantSlug, locale);
      return restaurant.mode === 'hold' ? [] : [{
        slug: stop.restaurantSlug, label: restaurant.name, query: restaurant.mapQuery,
        href: `/food/${stop.restaurantSlug}`, time: stop.time,
      }];
    }
    const raw = stop.spotSlug ? getSpot(stop.spotSlug) : undefined;
    if (!raw || !placeDirectionsAvailable(raw.slug)) return [];
    const spot = lSpot(raw, locale);
    return [{slug: spot.slug, label: spot.name, query: spot.mapQuery, href: `/spots/${spot.slug}`, time: stop.time}];
  });
}
