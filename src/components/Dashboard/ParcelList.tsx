import { Map, Calendar, ChevronRight } from 'lucide-react';
import type { ParcelFeature } from '../../utils/geojson';

interface ParcelListProps {
  parcels: ParcelFeature[];
}

export function ParcelList({ parcels }: ParcelListProps) {
  if (parcels.length === 0) {
    return (
      <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', marginTop: '1rem' }}>
        <Map size={48} color="var(--color-brand-accent)" style={{ margin: '0 auto 1rem' }} />
        <h3 className="h3">No Parcels Recorded</h3>
        <p className="text-body">Start mapping your land using the tracker below.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem', maxHeight: '40vh', overflowY: 'auto' }}>
      <h3 className="h3" style={{ marginBottom: '1rem' }}>Stored Parcels</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {parcels.map((parcel) => (
          <div 
            key={parcel.properties.id}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              padding: '1rem',
              backgroundColor: 'var(--color-bg-light)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--glass-border)'
            }}
          >
            <div>
              <h4 className="font-semibold">{parcel.properties.name}</h4>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                <span className="text-small" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Map size={14} />
                  {(parcel.properties.areaSqMeters / 10000).toFixed(2)} Ha
                </span>
                <span className="text-small" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} />
                  {new Date(parcel.properties.dateRecorded).toLocaleDateString()}
                </span>
              </div>
            </div>
            <button className="btn btn-icon btn-secondary">
              <ChevronRight size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
