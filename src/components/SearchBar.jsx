import React from 'react';
import { FaSearch } from 'react-icons/fa';

function SearchBar({ value, onChange }) {
  return (
    <label className="search-bar">
      <FaSearch className="search-icon" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by company or role"
        className="search-input"
        aria-label="Search applications"
      />
    </label>
  );
}

export default SearchBar;
