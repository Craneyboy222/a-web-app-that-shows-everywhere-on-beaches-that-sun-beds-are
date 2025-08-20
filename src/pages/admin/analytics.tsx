import React from 'react';
import useSWR from 'swr';
import { AdminLayout } from '@/components/AdminLayout';
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';
import { fetcher } from '@/utils/api';
import { Spinner } from '@/components/Spinner';
import { ErrorComponent } from '@/components/ErrorComponent';

const AdminAnalyticsPage: React.FC = () => {
  const { data, error } = useSWR('/api/admin/analytics', fetcher);

  if (error) return <ErrorComponent message="Failed to load analytics." />;
  if (!data) return <Spinner />;

  return (
    <AdminLayout>
      <AnalyticsDashboard analytics={data} />
    </AdminLayout>
  );
};

export default AdminAnalyticsPage;
