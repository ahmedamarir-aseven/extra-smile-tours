import { useEffect, useRef } from "react";
import type L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Plus, Minus, RotateCcw, MapPin } from "lucide-react";
import { mapDestinations } from "@/components/MoroccoMapExplorer";
import { getLocalizedStopInfo, type FinishModeKey } from "@/services/tripPlannerBuilder";
import type { LanguageCode } from "@/services/i18n";

interface TripRouteMapProps {
  selectedStopIds: string[];
  onToggleStop?: (stopId: string) => void;
  finishMode?: FinishModeKey;
  language: LanguageCode;
  summaryText: string;
  tipText?: string;
  heightClass?: string;
}

export function TripRouteMap({
  selectedStopIds,
  onToggleStop,
  finishMode = "round_trip",
  language,
  summaryText,
  tipText,
  heightClass = "h-[360px] sm:h-[420px]",
}: TripRouteMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const leafletRef = useRef<typeof L | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const polylineRef = useRef<L.Polyline | null>(null);
  const onToggleRef = useRef(onToggleStop);
  onToggleRef.current = onToggleStop;

  // Helper to create custom numbered pin or muted unselected pin HTML
  const createPinHtml = (stopId: string, orderIndex: number, name: string) => {
    const isSelected = orderIndex >= 0;
    if (isSelected) {
      return `
        <div style="position:relative;display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:9999px;background:#FCBF1D;color:#111827;font-weight:800;font-size:12px;border:2.5px solid #ffffff;box-shadow:0 3px 10px rgba(0,0,0,0.35);cursor:pointer;">
          ${orderIndex + 1}
          <div style="position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:3px;background:rgba(15,23,42,0.9);color:#ffffff;padding:1px 7px;border-radius:9999px;font-size:10px;font-weight:700;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,0.25);">
            ${name}
          </div>
        </div>
      `;
    }
    return `
      <div title="${name}" style="position:relative;display:flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:9999px;background:rgba(255,255,255,0.92);border:2px solid #64748b;box-shadow:0 2px 6px rgba(0,0,0,0.22);cursor:pointer;transition:transform .15s;">
        <div style="width:5px;height:5px;border-radius:9999px;background:#64748b;"></div>
      </div>
    `;
  };

  // Initialize Leaflet once on mount
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    let cancelled = false;
    let map: L.Map | null = null;

    void import("leaflet").then((leafletMod) => {
      if (cancelled || !containerRef.current || mapRef.current) return;
      const Leaflet = leafletMod.default ?? leafletMod;
      leafletRef.current = Leaflet;

      map = Leaflet.map(containerRef.current, {
        center: [31.9, -6.9],
        zoom: 5.8,
        minZoom: 5,
        maxZoom: 12,
        zoomControl: false,
        attributionControl: true,
        scrollWheelZoom: false,
      });

      Leaflet.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 18,
          attribution: "Esri | © OpenStreetMap",
        }
      ).addTo(map);

      mapDestinations.forEach((dest) => {
        const orderIndex = selectedStopIds.indexOf(dest.id);
        const localizedName = getLocalizedStopInfo(dest.id, language)?.name || dest.name;
        const icon = Leaflet.divIcon({
          className: "trip-route-pin",
          html: createPinHtml(dest.id, orderIndex, localizedName),
          iconSize: orderIndex >= 0 ? [28, 28] : [16, 16],
          iconAnchor: orderIndex >= 0 ? [14, 14] : [8, 8],
        });

        const marker = Leaflet.marker([dest.lat, dest.lng], {
          icon,
          zIndexOffset: orderIndex >= 0 ? 500 + orderIndex : 10,
        }).addTo(map!);

        marker.on("click", () => {
          onToggleRef.current?.(dest.id);
        });

        markersRef.current[dest.id] = marker;
      });

      mapRef.current = map;
      // Draw initial route polyline if >= 2 stops
      if (selectedStopIds.length >= 2) {
        const pts = selectedStopIds
          .map((id) => mapDestinations.find((d) => d.id === id))
          .filter((d): d is (typeof mapDestinations)[number] => Boolean(d))
          .map((d) => [d.lat, d.lng] as [number, number]);
        if (finishMode === "round_trip" && pts.length > 1) {
          pts.push(pts[0]);
        }
        polylineRef.current = Leaflet.polyline(pts, {
          color: "#0F172A",
          weight: 2.5,
          opacity: 0.78,
          dashArray: "6 7",
        }).addTo(map);

        map.fitBounds(Leaflet.latLngBounds(pts), { padding: [36, 36], maxZoom: 7.5 });
      }
    });

    return () => {
      cancelled = true;
      if (map) map.remove();
      mapRef.current = null;
      markersRef.current = {};
      polylineRef.current = null;
    };
  }, []);

  // Update markers & dashed route polyline whenever selected stops or language change
  useEffect(() => {
    const map = mapRef.current;
    const Leaflet = leafletRef.current;
    if (!map || !Leaflet) return;

    mapDestinations.forEach((dest) => {
      const marker = markersRef.current[dest.id];
      if (!marker) return;
      const orderIndex = selectedStopIds.indexOf(dest.id);
      const localizedName = getLocalizedStopInfo(dest.id, language)?.name || dest.name;
      marker.setIcon(
        Leaflet.divIcon({
          className: "trip-route-pin",
          html: createPinHtml(dest.id, orderIndex, localizedName),
          iconSize: orderIndex >= 0 ? [28, 28] : [16, 16],
          iconAnchor: orderIndex >= 0 ? [14, 14] : [8, 8],
        })
      );
      marker.setZIndexOffset(orderIndex >= 0 ? 500 + orderIndex : 10);
    });

    if (polylineRef.current) {
      polylineRef.current.remove();
      polylineRef.current = null;
    }

    const activeCoords = selectedStopIds
      .map((id) => mapDestinations.find((d) => d.id === id))
      .filter((d): d is (typeof mapDestinations)[number] => Boolean(d))
      .map((d) => [d.lat, d.lng] as [number, number]);

    if (activeCoords.length >= 2) {
      const lineCoords =
        finishMode === "round_trip" ? [...activeCoords, activeCoords[0]] : activeCoords;
      polylineRef.current = Leaflet.polyline(lineCoords, {
        color: "#0F172A",
        weight: 2.5,
        opacity: 0.8,
        dashArray: "6 7",
      }).addTo(map);
      map.fitBounds(Leaflet.latLngBounds(activeCoords), { padding: [38, 38], maxZoom: 7.5 });
    } else if (activeCoords.length === 1) {
      map.flyTo(activeCoords[0], 7.2, { duration: 0.45 });
    } else {
      map.flyTo([31.9, -6.9], 5.8, { duration: 0.45 });
    }
  }, [selectedStopIds, finishMode, language]);

  return (
    <div className="bg-card border border-border/80 rounded-2xl overflow-hidden shadow-soft">
      <div className={`relative w-full ${heightClass} bg-stone-100`}>
        <div ref={containerRef} className="w-full h-full z-10" />

        {/* Map Zoom & Fit Controls */}
        <div className="absolute top-3 right-3 z-[400] flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => mapRef.current?.zoomIn()}
            aria-label="Zoom in"
            className="w-8 h-8 rounded-lg bg-white/95 hover:bg-white text-stone-800 shadow-sm border border-stone-200 flex items-center justify-center cursor-pointer transition"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => mapRef.current?.zoomOut()}
            aria-label="Zoom out"
            className="w-8 h-8 rounded-lg bg-white/95 hover:bg-white text-stone-800 shadow-sm border border-stone-200 flex items-center justify-center cursor-pointer transition"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => mapRef.current?.flyTo([31.9, -6.9], 5.8, { duration: 0.45 })}
            aria-label="Reset map view"
            className="w-8 h-8 rounded-lg bg-white/95 hover:bg-white text-stone-800 shadow-sm border border-stone-200 flex items-center justify-center cursor-pointer transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Live Map Summary Readout Bar */}
      <div className="px-4 py-3 bg-stone-50 dark:bg-muted/40 border-t border-border/60 space-y-1">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground leading-relaxed">
          <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
          <span>{summaryText}</span>
        </div>
        {tipText && (
          <p className="text-[11px] text-muted-foreground font-light">{tipText}</p>
        )}
      </div>
    </div>
  );
}
