import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { PropertyProvider } from "./Context/PropertyContext.jsx";

createRoot(document.getElementById("root")).render(
  <PropertyProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </PropertyProvider>
);
