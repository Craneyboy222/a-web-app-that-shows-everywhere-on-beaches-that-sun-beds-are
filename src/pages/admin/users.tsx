import React from 'react';
import useSWR from 'swr';
import { AdminLayout } from '@/components/AdminLayout';
import { UserList } from '@/components/UserList';
import { fetcher } from '@/utils/api';
import { Spinner } from '@/components/Spinner';
import { ErrorComponent } from '@/components/ErrorComponent';

const AdminUsersPage: React.FC = () => {
  const { data, error } = useSWR('/api/admin/users', fetcher);

  if (error) return <ErrorComponent message="Failed to load users." />;
  if (!data) return <Spinner />;

  return (
    <AdminLayout>
      <UserList users={data} />
    </AdminLayout>
  );
};

export default AdminUsersPage;
