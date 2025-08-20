import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useBeaches } from '../hooks/useBeaches';
import { BeachSearchFilter } from '../components/BeachSearchFilter';

const HomePage: React.FC = () => {
  const { beaches, isLoading, error } = useBeaches();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading beaches</div>;

  return (
    <div className="p-4">
      <BeachSearchFilter />
      <MapContainer center={[51.505, -0.09]} zoom={13} className="h-96">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
        />
        {beaches.map(beach => (
          <Marker key={beach.id} position={[beach.location.lat, beach.location.lng]}>
            <Popup>{beach.name}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default HomePage;