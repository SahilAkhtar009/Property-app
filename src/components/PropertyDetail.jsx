import React from "react";

const PropertyDetail = ({ property }) => {
  if (!property) return <p>Property not found</p>;

  return (
    <div className="p-4 border rounded shadow">
      <h1 className="text-2xl font-bold">{property.title}</h1>
      <p className="text-gray-600">{property.location}</p>
      <p className="text-xl mt-2">${property.price}</p>
      <p className="mt-4">{property.description}</p>
    </div>
  );
};

export default PropertyDetail;
