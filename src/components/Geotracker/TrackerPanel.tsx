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
        <div className="glass-panel panel-content panel-content-center">
          <h2 className="h3">Map New Parcel</h2>
          <p className="text-body" style={{ marginBottom: '0.5rem' }}>
            Walk around the perimeter of your land to record its boundaries.
          </p>
          <button className="btn btn-primary w-full" onClick={onStart}>
            <Play size={20} />
            Start Mapping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="tracking-panel-container animate-slide-up">
      <div className="glass-panel panel-content">
        <div className="flex-between">
          <div>
            <div className="flex-center" style={{ color: 'var(--color-brand-primary)' }}>
              <div className="animate-pulse-glow" style={{ width: '10px', height: '10px', backgroundColor: 'var(--color-error)', borderRadius: '50%' }}></div>
              <span className="font-semibold">Tracking Active</span>
            </div>
            <p className="text-small flex-center" style={{ marginTop: '0.5rem' }}>
              <MapPin size={14} />
              {pointCount} points recorded
            </p>
          </div>
          
          <button className="btn btn-icon btn-danger" onClick={onCancel} title="Cancel">
            <X size={20} />
          </button>
        </div>

        <button 
          className="btn btn-primary w-full" 
          style={{ backgroundColor: 'var(--color-warning)' }} 
          onClick={onStop}
        >
          <Square size={20} />
          Stop & Save Parcel
        </button>
      </div>
    </div>
  );
}
