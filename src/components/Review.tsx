import React from 'react';

interface ReviewProps {
  user: string;
  rating: number;
  comment: string;
  date: string;
}

const Review: React.FC<ReviewProps> = ({ user, rating, comment, date }) => {
  return (
    <div className="border rounded-lg p-4 mb-4 bg-white">
      <div className="flex items-center mb-2">
        <span className="font-bold mr-2">{user}</span>
        <span className="text-yellow-500">{'★'.repeat(rating)}</span>
        <span className="ml-2 text-gray-600">{date}</span>
      </div>
      <p>{comment}</p>
    </div>
  );
};

export default Review;