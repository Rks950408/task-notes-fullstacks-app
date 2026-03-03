import React, { useState } from "react";

export const TaskFilters = ({
  status,
  statusOptions,
  onStatusChange,
  onSearchSubmit,
}) => {
  const [searchInput, setSearchInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit(searchInput);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSearchSubmit(searchInput);
    }
  };

  return (
    <div className="card filters-card">
      <h2>Filters</h2>
      <form onSubmit={handleSubmit} className="filters-form">
        <div className="field">
          <label htmlFor="search">Search</label>
          <input
            id="search"
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search by title..."
          />
        </div>

        <div className="field">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="primary-btn">
          Search
        </button>
      </form>
    </div>
  );
};

