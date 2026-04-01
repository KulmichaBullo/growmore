import { useState, useEffect } from 'react';
import { Leaf } from 'lucide-react';
import { FarmMap } from './components/Map/FarmMap';
import { TrackerPanel } from './components/Geotracker/TrackerPanel';
import { ParcelList } from './components/Dashboard/ParcelList';
import { useGeolocation } from './hooks/useGeolocation';
import { createParcelFeature } from './utils/geojson';
import type { ParcelFeature } from './utils/geojson';
import './App.css';

function App() {
  const { currentPosition, path, isTracking, startTracking, stopTracking, cancelTracking } = useGeolocation();
  const [parcels, setParcels] = useState<ParcelFeature[]>(() => {
    const saved = localStorage.getItem('growmore_parcels');
    return saved ? JSON.parse(saved) : [];
  });

  // Save parcels to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('growmore_parcels', JSON.stringify(parcels));
  }, [parcels]);

  const handleStopTracking = () => {
    // Generate feature BEFORE clearing path via stopTracking()
    if (path.length >= 3) {
      const name = `Parcel ${parcels.length + 1}`;
      const feature = createParcelFeature(name, path);
      if (feature) {
        setParcels(prev => [...prev, feature]);
      } else {
        alert("Could not generate a valid polygon from the walked path.");
      }
    } else {
      alert("Path is too short to form a polygon. Walk a larger area.");
    }
    stopTracking();
  };

  return (
    <div className="app-container">
      <header className="top-bar glass-panel" style={{ margin: '1rem', padding: '1rem 1.5rem', width: 'calc(100% - 2rem)', position: 'absolute', top: 0, zIndex: 1000 }}>
        <div className="header-title">
          <Leaf color="var(--color-brand-primary)" size={24} />
          Growmore
        </div>
      </header>

      <main className="map-wrapper">
        <FarmMap 
          currentPosition={currentPosition} 
          path={path} 
          isTracking={isTracking} 
          savedParcels={parcels} 
        />
        
        {/* If we're tracking, the list shouldn't be fully covering the map */}
        {!isTracking && (
          <div style={{ position: 'absolute', top: '5rem', left: '1rem', right: '1rem', zIndex: 1000 }}>
            <ParcelList parcels={parcels} />
          </div>
        )}

        <TrackerPanel 
          isTracking={isTracking}
          pointCount={path.length}
          onStart={startTracking}
          onStop={handleStopTracking}
          onCancel={cancelTracking}
        />
      </main>
    </div>
  );
}

export default App;
