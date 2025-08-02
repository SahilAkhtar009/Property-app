import React, { useState } from "react";
import { properties as initialProperties } from "../data";
import FilterBar from "../components/FilterBar";
import PropertyList from "../components/PropertyList";

const Home = () => {
  return (
    <div className="p-4">
      <FilterBar />
      <PropertyList />
    </div>
  );
};

export default Home;
