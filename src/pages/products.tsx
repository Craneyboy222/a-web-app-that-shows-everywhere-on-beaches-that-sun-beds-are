import React from 'react';
import { useSunBeds } from '../hooks/useSunBeds';
import { SunBedList } from '../components/SunBedList';
import { FilterPanel } from '../components/FilterPanel';

const ProductsPage: React.FC = () => {
  const { sunBeds, isLoading, error } = useSunBeds();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading sun beds</div>;

  return (
    <div className="p-4">
      <FilterPanel />
      <SunBedList sunBeds={sunBeds} />
    </div>
  );
};

export default ProductsPage;