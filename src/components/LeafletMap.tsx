"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Map as LeafletMapType, Marker as LeafletMarker } from "leaflet";
import "leaflet/dist/leaflet.css";

function subscribePointer(callback: () => void) {
  const media = window.matchMedia("(pointer: coarse)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export interface MapMarker {
  lat: number;
  lng: number;
  label: string;
  sub?: string;
  href?: string;
  approx?: boolean;
  num?: number;
  optional?: boolean;
}

export function LeafletMap({ markers, polyline = false, height = "h-[420px]", className = "", ariaLabel = "Map",
  activeMarker, onMarkerSelect, approximateLabel = "Approximate area", failureLabel = "Map unavailable. Use the place links below.",
  exploreLabel = "Explore map", doneLabel = "Done with map",
}: {
  markers: MapMarker[]; polyline?: boolean; height?: string; className?: string; ariaLabel?: string;
  activeMarker?: number; onMarkerSelect?: (index: number) => void; approximateLabel?: string; failureLabel?: string;
  exploreLabel?: string; doneLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMapType | null>(null);
  const markerRefs = useRef<LeafletMarker[]>([]);
  const selectRef = useRef(onMarkerSelect);
  const activeRef = useRef(activeMarker);
  const [failed, setFailed] = useState(false);
  const touch = useSyncExternalStore(subscribePointer, () => window.matchMedia("(pointer: coarse)").matches, () => false);
  const [exploring, setExploring] = useState(false);
  const interactionRef = useRef(false);
  const serialized = JSON.stringify(markers);

  useEffect(() => {
    const enabled = !touch || exploring;
    interactionRef.current = enabled;
    const map = mapRef.current;
    if (!map) return;
    if (enabled) { map.dragging.enable(); map.touchZoom.enable(); }
    else { map.dragging.disable(); map.touchZoom.disable(); }
  }, [touch, exploring]);

  useEffect(() => { selectRef.current = onMarkerSelect; }, [onMarkerSelect]);
  useEffect(() => {
    activeRef.current = activeMarker;
    markerRefs.current.forEach((marker, index) => {
      marker.getElement()?.setAttribute("aria-pressed", String(index === activeMarker));
      const badge = marker.getElement()?.firstElementChild as HTMLElement | null;
      if (badge) badge.style.outline = index === activeMarker ? "3px solid #ffae20" : "none";
      if (index === activeMarker) marker.openPopup();
    });
  }, [activeMarker]);

  useEffect(() => {
    let cancelled = false;
    const stops: MapMarker[] = JSON.parse(serialized);
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !ref.current || mapRef.current) return;
      const map = L.map(ref.current, { scrollWheelZoom: false, dragging: interactionRef.current, touchZoom: interactionRef.current });
      mapRef.current = map;
      let loaded = 0;
      const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors', maxZoom: 19,
      });
      tiles.on("tileload", () => { loaded++; if (!cancelled) setFailed(false); });
      tiles.on("tileerror", () => { if (!cancelled && loaded === 0) setFailed(true); });
      tiles.addTo(map);
      const points: [number, number][] = [];
      const primary: [number, number][] = [];
      markerRefs.current = stops.map((m, index) => {
        points.push([m.lat, m.lng]);
        if (!m.optional) primary.push([m.lat, m.lng]);
        const size = m.num ? 30 : 14;
        const icon = L.divIcon({ className: "", html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${m.optional ? "#657384" : "#315ade"};color:#fff;display:flex;align-items:center;justify-content:center;font:700 12px/1 Pretendard,Arial,sans-serif;border:2px solid #fff;box-shadow:0 1px 4px #0005">${m.num || ""}</div>`, iconSize: [size,size], iconAnchor: [size/2,size/2] });
        const marker = L.marker([m.lat,m.lng], { icon, title: m.label, alt: m.label, keyboard: true });
        const content = document.createElement("div");
        content.style.cssText = "font:500 13px/1.5 Pretendard,Arial,sans-serif";
        const title = document.createElement(m.href ? "a" : "strong");
        title.textContent = m.label;
        if (m.href && /^(https?:\/\/|\/)/.test(m.href)) (title as HTMLAnchorElement).href = m.href;
        content.append(title);
        for (const value of [m.sub, m.approx ? approximateLabel : undefined]) {
          if (!value) continue;
          const row = document.createElement("div"); row.textContent = value; content.append(row);
        }
        marker.bindPopup(content);
        marker.on("add", () => {
          const element = marker.getElement();
          element?.setAttribute("aria-label", m.label);
          if (selectRef.current) element?.setAttribute("aria-pressed", String(activeRef.current === index));
          if (activeRef.current === index) {
            const badge = element?.firstElementChild as HTMLElement | null;
            if (badge) badge.style.outline = "3px solid #ffae20";
          }
          element?.addEventListener("keydown", (event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            event.stopPropagation();
            marker.fire("click");
          });
        });
        marker.on("click", () => selectRef.current?.(index));
        marker.addTo(map);
        return marker;
      });
      if (polyline && primary.length > 1) L.polyline(primary, { color: "#315ade", weight: 3, opacity: .8, dashArray: "6 8" }).addTo(map);
      if (points.length === 1) map.setView(points[0], 14);
      else if (points.length > 1) map.fitBounds(L.latLngBounds(points).pad(.2), { maxZoom: 15 });
      else map.setView([37.5665,126.978],11);
      const observer = new ResizeObserver(() => map.invalidateSize({ pan: false }));
      observer.observe(ref.current);
      map.once("unload", () => observer.disconnect());
    })().catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; mapRef.current?.remove(); mapRef.current = null; markerRefs.current = []; };
  }, [serialized, polyline, approximateLabel]);

  return <div className={`${height} relative w-full overflow-hidden rounded-[8px] border border-line ${className}`}>
    <div ref={ref} role="region" aria-label={ariaLabel} className="h-full w-full" style={{ touchAction: touch && !exploring ? "pan-y" : undefined }} />
    {touch && <button type="button" aria-pressed={exploring} onClick={() => setExploring((value) => !value)} className="absolute right-3 top-3 z-[600] min-h-11 rounded-md border border-line bg-white px-3 text-xs font-semibold text-ink shadow focus-visible:outline-2 focus-visible:outline-indigo">{exploring ? doneLabel : exploreLabel}</button>}
    {failed && <p role="status" className="absolute left-12 right-3 top-3 z-[500] rounded bg-white p-3 text-xs text-ink shadow">{failureLabel}</p>}
  </div>;
}
