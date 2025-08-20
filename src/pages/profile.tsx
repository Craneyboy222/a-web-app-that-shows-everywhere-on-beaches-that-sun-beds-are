import React from 'react';
import { useProfile } from '../hooks/useProfile';
import { UserProfile } from '../components/UserProfile';
import { BookingHistory } from '../components/BookingHistory';
import { ReviewList } from '../components/ReviewList';

const ProfilePage: React.FC = () => {
  const { user, bookings, reviews, isLoading, error } = useProfile();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading profile</div>;

  return (
    <div className="p-4">
      <UserProfile user={user} />
      <BookingHistory bookings={bookings} />
      <ReviewList reviews={reviews} />
    </div>
  );
};

export default ProfilePage;