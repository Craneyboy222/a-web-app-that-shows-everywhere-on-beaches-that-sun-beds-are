import React from 'react';
import { useOrders } from '../hooks/useOrders';
import { OrderList } from '../components/OrderList';

const OrdersPage: React.FC = () => {
  const { orders, isLoading, error } = useOrders();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading orders</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Your Orders</h1>
      <OrderList orders={orders} />
    </div>
  );
};

export default OrdersPage;