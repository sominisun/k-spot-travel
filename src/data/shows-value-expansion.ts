import catalog from "./screen-travel-expansion.json";
import type { Show, Spot } from "@/lib/types";

export const shows = catalog.works.map(({ slug, title, koreanTitle, ott, years, genres, themeColor, synopsis, whyVisit, category, status, popularity, filmingSpots }) => ({ slug, title, koreanTitle, ott, years, genres, themeColor, synopsis, whyVisit, category, status, popularity, filmingSpots })) as Show[];
export const spots = catalog.spots.map(({ slug, name, koreanName, type, region, area, address, description, howToGet, hours, admission, tips, mapQuery, sources }) => ({ slug, name, koreanName, type, region, area, address, description, howToGet, hours, admission, tips, mapQuery, checkedAt: catalog.checkedAt, sources: sources.map(id => catalog.sources.find(source => source.id === id)).filter(source => source !== undefined).map(({ title, url, publisher }) => ({ title, url, publisher })) })) as Spot[];
