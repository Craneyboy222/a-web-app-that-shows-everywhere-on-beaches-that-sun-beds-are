import React from 'react';
import useSWR from 'swr';
import { AdminLayout } from '@/components/AdminLayout';
import { OrderList } from '@/components/OrderList';
import { fetcher } from '@/utils/api';
import { Spinner } from '@/components/Spinner';
import { ErrorComponent } from '@/components/ErrorComponent';

const AdminOrdersPage: React.FC = () => {
  const { data, error } = useSWR('/api/admin/orders', fetcher);

  if (error) return <ErrorComponent message="Failed to load orders." />;
  if (!data) return <Spinner />;

  return (
    <AdminLayout>
      <OrderList orders={data} />
    </AdminLayout>
  );
};

export default AdminOrdersPage;
