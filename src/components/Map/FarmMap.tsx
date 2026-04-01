import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Polygon, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { ParcelFeature } from '../../utils/geojson';

// Fix for default marker icons in Leaflet with Webpack/Vite
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface FarmMapProps {
  currentPosition: { latitude: number; longitude: number } | null;
  path: [number, number][];
  isTracking: boolean;
  savedParcels: ParcelFeature[];
}

function MapUpdater({ center }: { center: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom(), { animate: true });
    }
  }, [center, map]);
  return null;
}

export function FarmMap({ currentPosition, path, isTracking, savedParcels }: FarmMapProps) {
  // Default center to Kenya roughly if no position
  const defaultCenter: [number, number] = [0.0236, 37.9062];
  const center: [number, number] = currentPosition 
    ? [currentPosition.latitude, currentPosition.longitude] 
    : defaultCenter;

  return (
    <MapContainer 
      center={center} 
      zoom={16} 
      scrollWheelZoom={true} 
      style={{ height: '100%', width: '100%' }}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {isTracking && <MapUpdater center={center} />}

      {/* Render saved parcels */}
      {savedParcels.map((parcel) => {
        // GeoJSON is [lng, lat], we need [lat, lng] for react-leaflet Polygon
        const positions = parcel.geometry.coordinates[0].map(
          coord => [coord[1], coord[0]] as [number, number]
        );
        return (
          <Polygon 
            key={parcel.properties.id}
            positions={positions} 
            pathOptions={{ color: 'var(--color-brand-primary)', fillColor: 'var(--color-brand-accent)', fillOpacity: 0.4 }} 
          />
        );
      })}

      {/* Render current active tracking path */}
      {path.length > 0 && (
        <Polyline 
          positions={path} 
          pathOptions={{ color: 'var(--color-warning)', weight: 4, dashArray: '5, 10' }} 
        />
      )}

      {/* Current location marker */}
      {currentPosition && (
        <Marker position={[currentPosition.latitude, currentPosition.longitude]} />
      )}
    </MapContainer>
  );
}
