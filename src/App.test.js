import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";
import { services } from "./content/services";

test("muestra todos los servicios de content/services", () => {
  render(<App />);

  services.forEach(({ title }) =>
    expect(screen.getByRole("heading", { name: title })).toBeInTheDocument()
  );
});

test.each(services)("la página $path muestra su título", ({ path, pageTitle }) => {
  render(<App path={path} />);

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(pageTitle);
});

test("una URL desconocida muestra la página 404", () => {
  render(<App path="/no-existe" />);

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Página no encontrada"
  );
});
