import React, { createContext, useState } from "react";
import { properties as initialProperties } from "../data";

// Create context
export const PropertyContext = createContext();

// Provider component
export const PropertyProvider = ({ children }) => {
  const [properties, setProperties] = useState(initialProperties);
  const [filter, setFilter] = useState(initialProperties);

  const addProperty = (property) => {
    setProperties((prev) => [...prev, { ...property, id: Date.now() }]);
  };

  const filterByLocation = (text) => {
    if (!text.trim()) {
      setFilter(properties);
    } else {
      const filtered = properties.filter((p) =>
        p.location.toLowerCase().includes(text.toLowerCase())
      );
      setFilter(filtered);
    }
  };
  return (
    <PropertyContext.Provider
      value={{ properties, addProperty, filterByLocation, filter }}
    >
      {children}
    </PropertyContext.Provider>
  );
};
