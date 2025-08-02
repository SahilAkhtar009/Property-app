import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { PropertyContext } from "../Context/PropertyContext";

const PropertyList = () => {
  const { properties, filter } = useContext(PropertyContext);
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {filter.map((property) => (
        <div
          key={property.id}
          className="border p-4 rounded shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-bold">{property.title}</h2>
          <p>{property.location}</p>
          <p>${property.price}</p>
          <Link to={`/view/${property.id}`} className="text-blue-500">
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
};

export default PropertyList;
