import React from "react";

const Filters = ({ category, setCategory, priceRange, setPriceRange }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-6 flex flex-col sm:flex-row gap-4 justify-between items-center">
      {/* Category Filter */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-2 rounded-md focus:ring focus:ring-blue-300"
      >
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Home">Home</option>
      </select>

      {/* Price Filter */}
      <div className="flex items-center gap-2">
        <label className="font-medium">Max Price:</label>
        <input
          type="range"
          min="0"
          max="2000"
          step="50"
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          className="cursor-pointer"
        />
        <span className="font-semibold">${priceRange}</span>
      </div>
    </div>
  );
};

export default Filters;
