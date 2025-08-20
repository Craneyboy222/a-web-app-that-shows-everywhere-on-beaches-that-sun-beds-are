import React from 'react';
import useSWR from 'swr';
import { fetcher } from '@/utils/api';
import { CategoryList } from '@/components/CategoryList';
import { Spinner } from '@/components/Spinner';
import { ErrorComponent } from '@/components/ErrorComponent';

const CategoriesPage: React.FC = () => {
  const { data, error } = useSWR('/api/categories', fetcher);

  if (error) return <ErrorComponent message="Failed to load categories." />;
  if (!data) return <Spinner />;

  return (
    <div className="p-4">
      <CategoryList categories={data} />
    </div>
  );
};

export default CategoriesPage;
