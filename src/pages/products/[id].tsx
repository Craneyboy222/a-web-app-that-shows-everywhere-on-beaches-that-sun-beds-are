import React from 'react';
import { useRouter } from 'next/router';
import { useSunBedDetail } from '../../hooks/useSunBedDetail';
import { SunBedDetail } from '../../components/SunBedDetail';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const { sunBed, isLoading, error } = useSunBedDetail(Number(id));

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading sun bed details</div>;

  return (
    <div className="p-4">
      <SunBedDetail sunBed={sunBed} />
    </div>
  );
};

export default ProductDetailPage;