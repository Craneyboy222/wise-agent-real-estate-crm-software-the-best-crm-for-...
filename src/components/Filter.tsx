import React from 'react';

interface FilterProps {
  options: string[];
  selected: string;
  onChange: (option: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selected, onChange }) => {
  return (
    <div className="flex space-x-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`px-4 py-1 border rounded-md ${selected === option ? 'bg-gray-300' : ''}`}
          aria-pressed={selected === option}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Filter;
