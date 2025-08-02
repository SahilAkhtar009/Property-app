import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from "./pages/Home";
import AddProperty from "./pages/AddProperty";
import ViewProperty from "./pages/ViewProperty";

function App() {
  return (
    <Router>
      <nav className="bg-gray-800 text-white p-4 flex gap-4">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <Link to="/add" className="hover:underline">
          Add Property
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddProperty />} />
        <Route path="/view/:id" element={<ViewProperty />} />
      </Routes>
    </Router>
  );
}

export default App;
