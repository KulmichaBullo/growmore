import { FarmMap } from '../components/Map/FarmMap';
import { TrackerPanel } from '../components/Geotracker/TrackerPanel';
import { ParcelList } from '../components/Dashboard/ParcelList';
import { useGeolocation } from '../hooks/useGeolocation';
import { createParcelFeature } from '../utils/geojson';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';

export function FieldsScreen() {
  const { currentPosition, path, isTracking, startTracking, stopTracking, cancelTracking } = useGeolocation();
  
  // Fetch from Dexie IndexedDB
  const fields = useLiveQuery(() => db.fields.toArray()) || [];
  // Map our Dexie database row fields straight to geojson parcels for the map
  const parcels = fields.map(f => f.geojson);

  const handleStopTracking = async () => {
    if (path.length >= 3) {
      const name = `Parcel ${fields.length + 1}`;
      const feature = createParcelFeature(name, path);
      if (feature) {
        // Save to IndexedDB
        await db.fields.add({
          name: feature.properties.name,
          areaSqMeters: feature.properties.areaSqMeters,
          geojson: feature,
          createdAt: feature.properties.dateRecorded,
          status: 'Good'
        });
      } else {
        alert("Could not generate a valid polygon from the walked path.");
      }
    } else {
      alert("Path is too short to form a polygon. Walk a larger area.");
    }
    stopTracking();
  };

  return (
    <div style={{ position: 'relative', height: '100dvh', width: '100vw' }}>
      <FarmMap 
        currentPosition={currentPosition} 
        path={path} 
        isTracking={isTracking} 
        savedParcels={parcels} 
      />
      
      {!isTracking && (
        <div className="parcel-list-container" style={{ top: '1rem' }}>
          <ParcelList parcels={parcels} />
        </div>
      )}

      {/* Adding extra bottom margin here so the tracker panel avoids the bottom nav */}
      <div style={{ position: 'absolute', bottom: '80px', left: 0, right: 0, zIndex: 1000 }}>
        <TrackerPanel 
          isTracking={isTracking}
          pointCount={path.length}
          onStart={startTracking}
          onStop={handleStopTracking}
          onCancel={cancelTracking}
        />
      </div>
    </div>
  );
}
