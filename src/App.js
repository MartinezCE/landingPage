import React from "react";
import Layout from "./components/layout/Layout";
import { findPage, home } from "./content/pages";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ServicePage from "./pages/ServicePage";
import "./components/ui/responsive-image.css";
import "./index.css";

// Cada URL es un HTML propio (ver scripts/prerender.mjs), por eso
// los enlaces recargan la página y no hace falta un router en el cliente.
const App = ({ path = window.location.pathname }) => {
  const page = findPage(path);
  let content = <NotFound />;
  if (page === home) content = <Home />;
  else if (page.service) content = <ServicePage page={page} />;

  return <Layout>{content}</Layout>;
};

export default App;
