import { useEffect, useRef } from 'react';
import L from 'leaflet';

export interface MapMarkerItem {
  id: string;
  lat: number;
  lng: number;
  title: string;
  subtitle: string;
  category: 'destination' | 'hotel' | 'restaurant' | 'guide' | 'route';
  href?: string;
}

interface LeafletMapProps {
  markers: MapMarkerItem[];
  polyline?: [number, number][];
  heightClass?: string;
  center?: [number, number];
  zoom?: number;
}

const MARKER_COLORS: Record<MapMarkerItem['category'], string> = {
  destination: '#123B5D',
  hotel: '#C8A45D',
  restaurant: '#8B4513',
  guide: '#2D6A4F',
  route: '#123B5D',
};

function createPinIcon(color: string) {
  return L.divIcon({
    className: 'traveluz-pin',
    html: `<div style="width:18px;height:18px;border-radius:9999px;background:${color};border:3px solid #FFFFFF;box-shadow:0 4px 12px rgba(11,20,32,0.35);"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    popupAnchor: [0, -10],
  });
}

export function LeafletMap({
  markers,
  polyline,
  heightClass = 'h-[420px]',
  center = [40.45, 65.1],
  zoom = 6,
}: LeafletMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    if (polyline && polyline.length >= 2) {
      L.polyline(polyline, {
        color: '#C8A45D',
        weight: 3,
        dashArray: '8 6',
        opacity: 0.9,
      }).addTo(group);
    }

    const bounds: [number, number][] = [];

    markers.forEach((m) => {
      const marker = L.marker([m.lat, m.lng], {
        icon: createPinIcon(MARKER_COLORS[m.category]),
      });

      const popupContainer = document.createElement('div');
      popupContainer.className = 'p-3.5 min-w-[200px]';

      const titleEl = document.createElement('div');
      titleEl.className = 'font-bold text-sm text-[#123B5D] dark:text-[#F5F7FA]';
      titleEl.textContent = m.title;
      popupContainer.appendChild(titleEl);

      const subEl = document.createElement('div');
      subEl.className = 'mt-1 text-xs text-[#172B3A]/70 dark:text-[#F5F7FA]/70';
      subEl.textContent = m.subtitle;
      popupContainer.appendChild(subEl);

      if (m.href) {
        const linkEl = document.createElement('a');
        linkEl.href = m.href;
        linkEl.className = 'mt-2 inline-block text-xs font-semibold text-[#C8A45D] hover:underline';
        linkEl.textContent = 'View details →';
        popupContainer.appendChild(linkEl);
      }

      marker.bindPopup(popupContainer);
      marker.addTo(group);
      bounds.push([m.lat, m.lng]);
    });

    if (bounds.length === 1) {
      map.setView(bounds[0], 13);
    } else if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 13 });
    }
  }, [markers, polyline]);

  return (
    <div className={`w-full overflow-hidden rounded-lg border border-[#123B5D]/10 dark:border-white/10 ${heightClass}`}>
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
}
