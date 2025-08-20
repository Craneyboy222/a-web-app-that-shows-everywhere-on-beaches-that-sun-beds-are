import React from 'react';
import useSWR from 'swr';
import { AdminLayout } from '@/components/AdminLayout';
import { ProductList } from '@/components/ProductList';
import { fetcher } from '@/utils/api';
import { Spinner } from '@/components/Spinner';
import { ErrorComponent } from '@/components/ErrorComponent';

const AdminProductsPage: React.FC = () => {
  const { data, error } = useSWR('/api/admin/products', fetcher);

  if (error) return <ErrorComponent message="Failed to load products." />;
  if (!data) return <Spinner />;

  return (
    <AdminLayout>
      <ProductList products={data} />
    </AdminLayout>
  );
};

export default AdminProductsPage;
