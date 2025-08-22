import React from 'react';

interface SortProps {
  options: string[];
  selected: string;
  onChange: (option: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, selected, onChange }) => {
  return (
    <div className="flex space-x-2">
      <label htmlFor="sort-options" className="sr-only">Sort by</label>
      <select
        id="sort-options"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className="border rounded-md px-2 py-1"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;
