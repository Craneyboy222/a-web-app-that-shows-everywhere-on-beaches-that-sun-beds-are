import React from 'react';

interface FilterOption {
  label: string;
  value: string;
}

interface FilterProps {
  options: FilterOption[];
  selectedOptions: string[];
  onFilterChange: (selectedOptions: string[]) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selectedOptions, onFilterChange }) => {
  const handleCheckboxChange = (value: string) => {
    const newSelectedOptions = selectedOptions.includes(value)
      ? selectedOptions.filter(option => option !== value)
      : [...selectedOptions, value];
    onFilterChange(newSelectedOptions);
  };

  return (
    <div className="flex flex-col">
      {options.map(option => (
        <label key={option.value} className="flex items-center">
          <input
            type="checkbox"
            checked={selectedOptions.includes(option.value)}
            onChange={() => handleCheckboxChange(option.value)}
            aria-label={`Filter by ${option.label}`}
          />
          <span className="ml-2">{option.label}</span>
        </label>
      ))}
    </div>
  );
};

export default Filter;