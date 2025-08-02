import React, { useContext, useState } from "react";
import { PropertyContext } from "../Context/PropertyContext";

const PropertyForm = ({ onAdd }) => {
  const { addProperty } = useContext(PropertyContext);
  const [form, setForm] = useState({
    title: "",
    location: "",
    price: "",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addProperty(form);
    // if (!form.title || !form.location) return;
    // onAdd({ ...form, id: Date.now(), price: parseFloat(form.price) });
    setForm({ title: "", location: "", price: "", description: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {["title", "location", "price", "description"].map((field) => (
        <input
          key={field}
          type={field === "price" ? "number" : "text"}
          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          className="w-full border p-2 rounded"
          value={form[field]}
          onChange={(e) => setForm({ ...form, [field]: e.target.value })}
        />
      ))}
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Add Property
      </button>
    </form>
  );
};

export default PropertyForm;
