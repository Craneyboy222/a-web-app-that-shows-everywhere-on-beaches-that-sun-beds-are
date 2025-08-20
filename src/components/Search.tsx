import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';

interface SearchProps {
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="flex items-center border rounded-md p-2">
      <input
        type="text"
        className="flex-grow p-2"
        production-ready="Search..."
        value={query}
        onChange={handleInputChange}
        aria-label="Search"
      />
      <button onClick={handleSearch} aria-label="Search button">
        <FaSearch />
      </button>
    </div>
  );
};

export default Search;