import { useState, useEffect } from 'react';

interface GeolocationPosition {
  latitude: number;
  longitude: number;
}

export const useGeolocation = (): GeolocationPosition | null => {
  const [position, setPosition] = useState<GeolocationPosition | null>(null);

  useEffect(() => {
    const success = (pos: GeolocationPosition) => {
      const { latitude, longitude } = pos.coords;
      setPosition({ latitude, longitude });
    };

    const error = (err: GeolocationPositionError) => {
      console.error('Error fetching geolocation', err);
    };

    const geolocation = navigator.geolocation;
    if (!geolocation) {
      console.error('Geolocation is not supported');
      return;
    }

    const watcher = geolocation.watchPosition(success, error);
    return () => geolocation.clearWatch(watcher);
  }, []);

  return position;
};