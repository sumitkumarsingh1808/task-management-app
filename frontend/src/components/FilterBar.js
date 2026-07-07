import React from "react";

function FilterBar({ filters, onChange }) {
  const handle = (e) => {
    const { name, value } = e.target;
    onChange({ ...filters, [name]: value });
  };

  return (
    <div className="filter-bar card">
      <label>
        Status
        <select name="status" value={filters.status} onChange={handle}>
          <option value="">All</option>
          <option value="PENDING">Pending</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </label>

      <label>
        Priority
        <select name="priority" value={filters.priority} onChange={handle}>
          <option value="">All</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
      </label>
    </div>
  );
}

export default FilterBar;
