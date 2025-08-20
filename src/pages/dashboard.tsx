import React from 'react';
import { useSunBedManagement } from '../hooks/useSunBedManagement';
import { SunBedTable } from '../components/SunBedTable';
import { Button } from '../components/Button';

const DashboardPage: React.FC = () => {
  const { sunBeds, isLoading, error, updateSunBed } = useSunBedManagement();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading sun beds</div>;

  const handleUpdate = (id: number, data: any) => {
    updateSunBed(id, data);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Admin Dashboard</h1>
      <SunBedTable sunBeds={sunBeds} onUpdate={handleUpdate} />
      <Button onClick={() => alert('Feature coming soon')}>Add Sun Bed</Button>
    </div>
  );
};

export default DashboardPage;