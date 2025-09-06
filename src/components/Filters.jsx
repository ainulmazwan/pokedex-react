import React from "react";

const Filters = (props) => {
  const { search, type, types, onSearchChange, onTypeChange } = props;
  return (
    <div className="filters">
      {/* INSTRUCTION: Add a text input for searching by name */}
      <input
        type="text"
        value={search}
        placeholder="name"
        onChange={(e) => {
          onSearchChange(e.target.value);
          console.log(e.target.value);
        }}
      />
      {/* INSTRUCTION: Add a select field for filtering by type */}
      <select
        value={type}
        defaultValue={"all"}
        onChange={(e) => {
          onTypeChange(e.target.value);
          console.log(e.target.value);
        }}
      >
        <option type="all">all</option>
        {types.map((type) => (
          <option value={type} key={type}>
            {type}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filters;
