import { Play, Square, X, MapPin } from 'lucide-react';

interface TrackerPanelProps {
  isTracking: boolean;
  onStart: () => void;
  onStop: () => void;
  onCancel: () => void;
  pointCount: number;
}

export function TrackerPanel({ isTracking, onStart, onStop, onCancel, pointCount }: TrackerPanelProps) {
  if (!isTracking) {
    return (
      <div className="tracking-panel-container animate-slide-up">
        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <h2 className="h3" style={{ marginBottom: '1rem' }}>Map New Parcel</h2>
          <p className="text-body" style={{ marginBottom: '1.5rem' }}>
            Walk around the perimeter of your land to record its boundaries.
          </p>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={onStart}>
            <Play size={20} />
            Start Mapping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="tracking-panel-container animate-slide-up">
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-brand-primary)' }}>
              <div className="animate-pulse-glow" style={{ width: '10px', height: '10px', backgroundColor: 'var(--color-error)', borderRadius: '50%' }}></div>
              <span className="font-semibold">Tracking Active</span>
            </div>
            <p className="text-small" style={{ marginTop: '0.5rem' }}>
              <MapPin size={14} style={{ display: 'inline', marginRight: '4px' }} />
              {pointCount} points recorded
            </p>
          </div>
          
          <button className="btn btn-icon btn-danger" onClick={onCancel} title="Cancel">
            <X size={20} />
          </button>
        </div>

        <button 
          className="btn btn-primary" 
          style={{ width: '100%', backgroundColor: 'var(--color-warning)' }} 
          onClick={onStop}
        >
          <Square size={20} />
          Stop & Save Parcel
        </button>
      </div>
    </div>
  );
}
