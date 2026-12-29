import React, { useState } from "react";
import "./styles.css";

const ENDPOINT = "https://formsubmit.co/ajax/nano-kapo@hotmail.com";
const WHATSAPP_URL = "https://walink.co/303348";
const INSTAGRAM_URL =
  "https://instagram.com/entrenamientosnano?igshid=MzRlODBiNWFlZA==";

const EMPTY_FORM = {
  name: "",
  email: "",
  tipoConsulta: "",
  message: "",
  _honey: "",
};

// Se descarga recién cuando hace falta mostrar un aviso.
const showAlert = async (options) => {
  const { default: Swal } = await import("sweetalert2");
  return Swal.fire(options);
};

const Contact = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = ({ target }) =>
    setForm((current) => ({ ...current, [target.name]: target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Campo trampa: las personas no lo ven, los bots lo completan.
    if (form._honey) return;

    const data = {
      name: form.name.trim(),
      email: form.email.trim(),
      tipoConsulta: form.tipoConsulta,
      message: form.message.trim(),
    };

    if (Object.values(data).some((value) => !value)) {
      showAlert({
        icon: "warning",
        title: "Faltan datos",
        text: "Completá todos los campos antes de enviar.",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
      return;
    }

    setIsLoading(true);
    try {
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

      setForm(EMPTY_FORM);
      showAlert({
        icon: "success",
        title: "Mensaje enviado",
        text: "El mensaje fue enviado con éxito.",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    } catch (error) {
      showAlert({
        icon: "error",
        title: "No pudimos enviar el mensaje",
        text: "Probá de nuevo en unos minutos o escribinos por WhatsApp.",
        footer: `<a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="Contact" className="flex flex-col w-full items-center mt-20 mb-20">
      <h2 className="text-center">Contactame</h2>
      <p className="text-center mb-8 mt-8 text-lg">
        Comienza tu viaje hacia un cuerpo más fuerte y en forma hoy mismo.
      </p>

      <div className="card-contact flex flex-row justify-center">
        <form className="flex flex-col w-2/4 p-12" onSubmit={handleSubmit}>
          <section className="flex flex-col items-start mb-4">
            <label htmlFor="name">Nombre:</label>
            <input
              id="name"
              type="text"
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </section>

          <section className="flex flex-col items-start mb-4">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              className="border-b border-gray-500 outline-none focus:border-black"
              type="email"
              name="email"
              autoComplete="email"
              value={form.email}
              placeholder="tumail@gmail.com"
              onChange={handleChange}
              required
            />
          </section>

          <section className="flex flex-col items-start mb-4">
            <label htmlFor="tipoConsulta">Tipo de entrenamiento:</label>
            <select
              id="tipoConsulta"
              name="tipoConsulta"
              value={form.tipoConsulta}
              onChange={handleChange}
              required
            >
              <option value="">Seleccione un tipo de entrenamiento</option>
              <option value="grupal">Grupal</option>
              <option value="personalizado">Personalizado</option>
            </select>
          </section>

          <section className="flex flex-col items-start mb-4">
            <label htmlFor="message">Mensaje:</label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={2}
              required
              placeholder="Me gustaría saber tarifas y horarios ..."
            ></textarea>
          </section>

          <input
            type="text"
            name="_honey"
            value={form._honey}
            onChange={handleChange}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <button
            className="hover:text-lime-400 hover:border-lime-400 disabled:opacity-50"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? "Enviando..." : "Enviar"}
          </button>
        </form>
        <div className="bg-sky-950 w-2/4 p-12 text">
          <h2>Contacto</h2>
          <p className="text-lg mt-6">
            Podés contactarme fácilmente a través de{" "}
            <a
              className="hover:text-teal-500"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram (@entrenamientosNano)
            </a>{" "}
            o{" "}
            <a
              className="hover:text-teal-500"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            . <br />
            También podés utilizar el formulario adjunto para enviarme un
            mensaje directamente. <br />
            ¡Espero saber que querés empezar tu cambio físico hoy!
          </p>
        </div>
      </div>
    </div>
  );
};
export default Contact;
