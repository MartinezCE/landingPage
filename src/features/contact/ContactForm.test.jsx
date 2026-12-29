import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Swal from "sweetalert2";
import ContactForm from "./ContactForm";

jest.mock("sweetalert2", () => ({
  __esModule: true,
  default: { fire: jest.fn() },
}));

const fillForm = (name = "Ana") => {
  userEvent.type(screen.getByLabelText("Nombre:"), name);
  userEvent.type(screen.getByLabelText("Email:"), "ana@example.com");
  userEvent.selectOptions(
    screen.getByLabelText("Tipo de entrenamiento:"),
    "grupal"
  );
  userEvent.type(screen.getByLabelText("Mensaje:"), "Hola");
};
const submit = () =>
  userEvent.click(screen.getByRole("button", { name: "Enviar" }));
const alertIcon = () => Swal.fire.mock.calls[0]?.[0].icon;
const respond = (body, ok = true) =>
  (global.fetch = jest.fn().mockResolvedValue({ ok, json: async () => body }));

test("envía los datos y limpia el formulario", async () => {
  respond({ success: "true" });
  render(<ContactForm />);
  fillForm();
  submit();

  await waitFor(() => expect(alertIcon()).toBe("success"));
  expect(JSON.parse(global.fetch.mock.calls[0][1].body)).toEqual({
    name: "Ana",
    email: "ana@example.com",
    tipoConsulta: "grupal",
    message: "Hola",
  });
  expect(screen.getByLabelText("Nombre:")).toHaveValue("");
});

test("ante un error avisa, conserva los datos y reactiva el botón", async () => {
  respond({ success: "false" });
  render(<ContactForm />);
  fillForm();
  submit();

  await waitFor(() => expect(alertIcon()).toBe("error"));
  expect(screen.getByRole("button", { name: "Enviar" })).toBeEnabled();
  expect(screen.getByLabelText("Nombre:")).toHaveValue("Ana");
});

test("no envía campos con solo espacios", async () => {
  respond({ success: "true" });
  render(<ContactForm />);
  fillForm("   ");
  submit();

  await waitFor(() => expect(alertIcon()).toBe("warning"));
  expect(global.fetch).not.toHaveBeenCalled();
});

test("no envía si un bot completa el campo trampa", () => {
  respond({ success: "true" });
  const { container } = render(<ContactForm />);
  fillForm();
  // El campo está oculto, por eso se busca por nombre.
  // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
  userEvent.type(container.querySelector('[name="_honey"]'), "spam");
  submit();

  expect(global.fetch).not.toHaveBeenCalled();
});
