import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

export { links, site } from "./content/site";
export { notFound, pages } from "./content/pages";
export { default as images } from "./content/images.json";

export const render = (path) =>
  renderToString(
    <React.StrictMode>
      <App path={path} />
    </React.StrictMode>
  );
