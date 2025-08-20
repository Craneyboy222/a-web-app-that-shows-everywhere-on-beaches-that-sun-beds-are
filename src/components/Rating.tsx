import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  maxStars?: number;
  initialRating?: number;
  onRatingChange?: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxStars = 5, initialRating = 0, onRatingChange }) => {
  const [rating, setRating] = useState(initialRating);

  const handleRating = (newRating: number) => {
    setRating(newRating);
    if (onRatingChange) {
      onRatingChange(newRating);
    }
  };

  return (
    <div className="flex">
      {[...Array(maxStars)].map((_, index) => (
        <FaStar
          key={index}
          className={index < rating ? 'text-yellow-500' : 'text-gray-300'}
          onClick={() => handleRating(index + 1)}
          aria-label={`Rate ${index + 1} out of ${maxStars}`}
        />
      ))}
    </div>
  );
};

export default Rating;