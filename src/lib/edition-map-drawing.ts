import map from "../../public/editions/old-seoul-on-screen/day-map-data.json";
import { oldSeoulEdition } from "@/data/old-seoul-edition";
import type { EditionMapDrawing } from "@/components/EditionPlanBMap";

// Project on the server so the browser receives only the displayed SVG geometry.
export function editionMapDrawing(): EditionMapDrawing {
  const [south, west, north, east] = map.bounds;
  const cos = Math.cos(((north + south) / 2) * Math.PI / 180);
  const scale = Math.min(584 / ((east - west) * cos), 344 / (north - south));
  const project = (point: number[]) => ({ x: 320 + (point[1] - (west + east) / 2) * cos * scale, y: 200 - (point[0] - (south + north) / 2) * scale });
  const path = (points: number[][]) => points.map((point, index) => { const p = project(point); return `${index ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(" ");
  return {
    roads: map.features.filter((f) => ["primary", "secondary", "tertiary", "trunk"].includes(f.tags.highway ?? "")).map((f) => path(f.coordinates)),
    water: map.features.filter((f) => ["river", "stream"].includes(f.tags.waterway ?? "") && !f.tags.tunnel && !(f.tags.layer ?? "0").startsWith("-")).map((f) => path(f.coordinates)),
    routes: map.routes.map((route) => ({ id: route.id, path: path(route.coordinates), latePath: path(route.coordinates.filter((p) => p[1] >= map.stations[2].point[1])) })),
    pins: map.stops.map((stop) => ({ index: stop.index, label: stop.label, ...project(stop.point) })),
    museum: project(oldSeoulEdition.navigation.museum.point),
  };
}
