// Único punto que conoce al proveedor del formulario (hoy FormSubmit).
// REACT_APP_FORM_ENDPOINT permite cambiarlo sin tocar código.
const ENDPOINT =
  process.env.REACT_APP_FORM_ENDPOINT ||
  "https://formsubmit.co/ajax/nano-kapo@hotmail.com";

export async function sendContactMessage(data) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });
  const result = await response.json();

  // FormSubmit puede responder 200 con success: "false".
  if (!response.ok || String(result.success) === "false") {
    throw new Error(result.message || "Error al enviar el formulario");
  }
}
