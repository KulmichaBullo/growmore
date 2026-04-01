import { useState, useCallback, useRef } from 'react';

interface GeoLocationState {
  accuracy: number;
  altitude: number | null;
  altitudeAccuracy: number | null;
  heading: number | null;
  latitude: number;
  longitude: number;
  speed: number | null;
  timestamp: number;
}

export function useGeolocation() {
  const [currentPosition, setCurrentPosition] = useState<GeoLocationState | null>(null);
  const [path, setPath] = useState<[number, number][]>([]);
  const [isTracking, setIsTracking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const watchIdRef = useRef<number | null>(null);

  const startTracking = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setIsTracking(true);
    setPath([]); // Reset path
    setError(null);

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy, altitude, altitudeAccuracy, heading, speed } = position.coords;
        const newPos = {
          latitude, longitude, accuracy, altitude, altitudeAccuracy, heading, speed,
          timestamp: position.timestamp
        };
        setCurrentPosition(newPos);
        setPath((prev) => [...prev, [latitude, longitude]]);
      },
      (err) => {
        setError(err.message);
        setIsTracking(false);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 5000,
      }
    );
  }, []);

  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsTracking(false);
  }, []);

  const cancelTracking = useCallback(() => {
    stopTracking();
    setPath([]);
  }, [stopTracking]);

  return {
    currentPosition,
    path,
    isTracking,
    error,
    startTracking,
    stopTracking,
    cancelTracking
  };
}
