import { links } from "../../content/site";

const TIMED = {
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
};

const ALERTS = {
  incomplete: {
    ...TIMED,
    icon: "warning",
    title: "Faltan datos",
    text: "Completá todos los campos antes de enviar.",
  },
  success: {
    ...TIMED,
    icon: "success",
    title: "Mensaje enviado",
    text: "El mensaje fue enviado con éxito.",
  },
  error: {
    icon: "error",
    title: "No pudimos enviar el mensaje",
    text: "Probá de nuevo en unos minutos o escribinos por WhatsApp.",
    footer: `<a href="${links.whatsapp}" target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>`,
  },
};

// SweetAlert se descarga recién cuando hace falta mostrar un aviso.
export async function showAlert(type) {
  const { default: Swal } = await import("sweetalert2");
  return Swal.fire(ALERTS[type]);
}
