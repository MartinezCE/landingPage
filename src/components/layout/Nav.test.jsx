import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Nav from "./Nav";

test("el menú mobile se abre y se cierra con Escape", async () => {
  render(<Nav />);
  const button = screen.getByRole("button", { name: "Abrir menú" });

  userEvent.click(button);
  await waitFor(() => expect(button).toHaveAttribute("aria-expanded", "true"));

  userEvent.keyboard("{Escape}");
  await waitFor(() => expect(button).toHaveAttribute("aria-expanded", "false"));
});
