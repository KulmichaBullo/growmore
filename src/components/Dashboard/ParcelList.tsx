import { Map, Calendar, ChevronRight } from 'lucide-react';
import type { ParcelFeature } from '../../utils/geojson';

interface ParcelListProps {
  parcels: ParcelFeature[];
}

export function ParcelList({ parcels }: ParcelListProps) {
  if (parcels.length === 0) {
    return (
      <div className="glass-panel panel-content panel-content-center">
        <Map size={48} color="var(--color-brand-accent)" style={{ margin: '0 auto' }} />
        <h3 className="h3">No Parcels Recorded</h3>
        <p className="text-body">Start mapping your land using the tracker below.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel panel-content parcel-list-scroll">
      <h3 className="h3">Stored Parcels</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {parcels.map((parcel) => (
          <div 
            key={parcel.properties.id}
            className="parcel-card flex-between"
          >
            <div>
              <h4 className="font-semibold">{parcel.properties.name}</h4>
              <div className="flex-center" style={{ gap: '1rem', marginTop: '0.5rem' }}>
                <span className="text-small flex-center">
                  <Map size={14} />
                  {(parcel.properties.areaSqMeters / 10000).toFixed(2)} Ha
                </span>
                <span className="text-small flex-center">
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
