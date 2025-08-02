import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import PropertyDetail from "../components/PropertyDetail";
import { PropertyContext } from "../Context/PropertyContext";

const ViewProperty = () => {
  const { id } = useParams();
  const { properties } = useContext(PropertyContext);
  const property = properties.find((p) => p.id === parseInt(id));

  return (
    <div className="p-4">
      <PropertyDetail property={property} />
    </div>
  );
};

export default ViewProperty;
