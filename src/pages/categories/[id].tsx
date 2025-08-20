import React from 'react';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import { CategoryDetail } from '@/components/CategoryDetail';
import { fetcher } from '@/utils/api';
import { Spinner } from '@/components/Spinner';
import { ErrorComponent } from '@/components/ErrorComponent';

const CategoryDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const { data, error } = useSWR(id ? `/api/categories/${id}` : null, fetcher);

  if (error) return <ErrorComponent message="Failed to load category details." />;
  if (!data) return <Spinner />;

  return (
    <div className="p-4">
      <CategoryDetail category={data} />
    </div>
  );
};

export default CategoryDetailPage;
