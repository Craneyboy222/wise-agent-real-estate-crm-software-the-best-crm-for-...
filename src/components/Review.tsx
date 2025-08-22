import React from 'react';
import { StarIcon } from '@heroicons/react/solid';

interface ReviewProps {
  rating: number;
  maxRating?: number;
}

const Review: React.FC<ReviewProps> = ({ rating, maxRating = 5 }) => {
  return (
    <div className="flex">
      {[...Array(maxRating)].map((_, index) => (
        <StarIcon
          key={index}
          className={`w-5 h-5 ${index < rating ? 'text-yellow-500' : 'text-gray-300'}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
};

export default Review;