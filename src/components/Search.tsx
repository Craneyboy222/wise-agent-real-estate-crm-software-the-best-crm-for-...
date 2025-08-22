import React, { useState } from 'react';

interface SearchProps {
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex space-x-2">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        production-ready="Search..."
        className="border rounded-md px-2 py-1"
        aria-label="Search"
      />
      <button type="submit" className="bg-blue-500 text-white rounded-md px-4 py-1">
        Search
      </button>
    </form>
  );
};

export default Search;
