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
