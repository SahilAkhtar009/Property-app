import React, { useState } from "react";
import PropertyForm from "../components/PropertyForm";

const AddProperty = () => {
  const [properties, setProperties] = useState([]);

  const handleAdd = (property) => {
    setProperties([...properties, property]);
    alert("Property added!");
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add New Property</h1>
      <PropertyForm />
    </div>
  );
};

export default AddProperty;
