import React from 'react';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import { OrderDetail } from '@/components/OrderDetail';
import { fetcher } from '@/utils/api';
import { Spinner } from '@/components/Spinner';
import { ErrorComponent } from '@/components/ErrorComponent';

const OrderDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const { data, error } = useSWR(id ? `/api/orders/${id}` : null, fetcher);

  if (error) return <ErrorComponent message="Failed to load order details." />;
  if (!data) return <Spinner />;

  return (
    <div className="p-4">
      <OrderDetail order={data} />
    </div>
  );
};

export default OrderDetailPage;
