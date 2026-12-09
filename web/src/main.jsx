import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { AlertArt } from "./components/AlertArt/AlertArt.jsx";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="alert-art" element={<AlertArt />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
