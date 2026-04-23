import React from 'react';

const SearchBar = ({ searchQuery, setSearchQuery, placeholder }) => {
  return (
    <div className="input-group">
      <span className="input-group-text">
        <i className="bi bi-search"></i>
      </span>
      <input
        type="text"
        className="form-control"
        placeholder={placeholder || "Search items..."}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      {searchQuery && (
        <button
          className="btn btn-outline-secondary"
          type="button"
          onClick={() => setSearchQuery('')}
        >
          <i className="bi bi-x"></i>
        </button>
      )}
    </div>
  );
};

export default SearchBar;
