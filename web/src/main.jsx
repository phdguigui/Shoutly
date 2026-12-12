import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { AlertArtPage } from "./pages/AlertArtPage.jsx";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="alert-art/:streamerCode" element={<AlertArtPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
