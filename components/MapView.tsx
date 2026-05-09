"use client";

import { useEffect, useRef, useState } from "react";
import { Workshop } from "@/lib/types";
import { Loader2 } from "lucide-react";

interface MapViewProps {
  workshops: Workshop[];
  center?: [number, number];
  zoom?: number;
  onWorkshopClick?: (workshop: Workshop) => void;
  selectedId?: string;
  className?: string;
}

export default function MapView({
  workshops,
  center = [12.9716, 77.5946],
  zoom = 12,
  onWorkshopClick,
  selectedId,
  className = "",
}: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const initMap = async () => {
      const L = (await import("leaflet")).default;

      const map = L.map(mapRef.current!, {
        zoomControl: false,
      }).setView(center, zoom);

      L.control.zoom({ position: "bottomright" }).addTo(map);

      // Dark tile layer
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
          subdomains: "abcd",
          maxZoom: 19,
        }
      ).addTo(map);

      // User location marker
      const userIcon = L.divIcon({
        className: "custom-marker",
        html: `<div style="width:16px;height:16px;background:linear-gradient(135deg,#6366f1,#06b6d4);border-radius:50%;border:3px solid white;box-shadow:0 0 20px rgba(99,102,241,0.6);animation:pulse 2s infinite"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });
      L.marker(center, { icon: userIcon }).addTo(map).bindPopup("📍 You are here");

      // Workshop markers
      workshops.forEach((workshop) => {
        const isSelected = workshop.id === selectedId;
        const markerColor = workshop.isOpen
          ? isSelected
            ? "#6366f1"
            : "#10b981"
          : "#ef4444";

        const workshopIcon = L.divIcon({
          className: "custom-marker",
          html: `
            <div style="position:relative;cursor:pointer;">
              <div style="width:${isSelected ? 40 : 32}px;height:${isSelected ? 40 : 32}px;background:${markerColor};border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:2px solid white;box-shadow:0 4px 15px ${markerColor}66;display:flex;align-items:center;justify-content:center;transition:all 0.3s">
                <span style="transform:rotate(45deg);font-size:${isSelected ? 16 : 12}px">🔧</span>
              </div>
              ${isSelected ? `<div style="position:absolute;top:-8px;left:50%;transform:translateX(-50%);background:#6366f1;color:white;padding:2px 8px;border-radius:8px;font-size:10px;white-space:nowrap;font-weight:600">${workshop.name}</div>` : ""}
            </div>
          `,
          iconSize: [isSelected ? 40 : 32, isSelected ? 40 : 32],
          iconAnchor: [isSelected ? 20 : 16, isSelected ? 40 : 32],
        });

        const marker = L.marker([workshop.lat, workshop.lng], {
          icon: workshopIcon,
        }).addTo(map);

        marker.bindPopup(`
          <div style="min-width:180px;padding:4px">
            <h3 style="font-weight:700;font-size:14px;margin:0 0 4px">${workshop.name}</h3>
            <p style="font-size:12px;color:#94a3b8;margin:0 0 4px">${workshop.address}</p>
            <div style="display:flex;align-items:center;gap:4px;margin-bottom:4px">
              <span style="color:#fbbf24">★</span>
              <span style="font-weight:600;font-size:13px">${workshop.rating}</span>
              <span style="font-size:11px;color:#64748b">(${workshop.reviewCount})</span>
            </div>
            <span style="font-size:11px;padding:2px 8px;border-radius:10px;background:${workshop.isOpen ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)"};color:${workshop.isOpen ? "#34d399" : "#f87171"}">${workshop.isOpen ? "Open" : "Closed"}</span>
          </div>
        `);

        if (onWorkshopClick) {
          marker.on("click", () => onWorkshopClick(workshop));
        }
      });

      mapInstanceRef.current = map;
      setLoading(false);
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`relative rounded-2xl overflow-hidden ${className}`}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 z-10 rounded-2xl">
          <div className="flex items-center gap-3 text-slate-400">
            <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
            <span className="text-sm font-medium">Loading map...</span>
          </div>
        </div>
      )}
      <div
        ref={mapRef}
        className="w-full h-full"
        style={{ minHeight: "400px" }}
      />
    </div>
  );
}
