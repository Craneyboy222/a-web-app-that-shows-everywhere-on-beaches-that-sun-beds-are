import React from 'react';

interface SortProps {
  options: { label: string; value: string }[];
  selectedOption: string;
  onSortChange: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, selectedOption, onSortChange }) => {
  return (
    <div className="flex items-center">
      <label htmlFor="sort" className="mr-2">Sort by:</label>
      <select
        id="sort"
        value={selectedOption}
        onChange={(e) => onSortChange(e.target.value)}
        className="p-2 border"
        aria-label="Sort options"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;