import React from 'react';

interface RatingProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
}

const Rating: React.FC<RatingProps> = ({ value, max, onChange }) => {
  return (
    <div className="flex space-x-1">
      {Array.from({ length: max }, (_, index) => (
        <button
          key={index}
          onClick={() => onChange(index + 1)}
          className={`text-xl ${index < value ? 'text-yellow-500' : 'text-gray-300'}`}
          aria-label={`Rate ${index + 1} out of ${max}`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;
