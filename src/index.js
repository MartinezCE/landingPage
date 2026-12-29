import React from "react";
import ReactDOM from "react-dom/client";
import { startAnalytics } from "./analytics";
import App from "./App";

const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// En producción el HTML ya viene renderizado para esa URL: solo se hidrata.
const path = window.location.pathname.replace(/\/+$/, "") || "/";
if (container.dataset.path === path) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
startAnalytics();
