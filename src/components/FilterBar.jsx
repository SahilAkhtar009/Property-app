import React, { useContext, useState } from "react";
import { PropertyContext } from "../Context/PropertyContext";

const FilterBar = () => {
  const [inpVal, setInpVal] = useState("");
  const { filterByLocation } = useContext(PropertyContext);
  const handleChange = (e) => {
    setInpVal(e.target.value);
    filterByLocation(e.target.value);
  };
  return (
    <div className="mb-4 flex gap-4 flex-wrap">
      <input
        onChange={handleChange}
        type="text"
        placeholder="Search by location"
        className="border p-2 rounded w-full sm:w-auto"
        value={inpVal}
      />
    </div>
  );
};

export default FilterBar;
