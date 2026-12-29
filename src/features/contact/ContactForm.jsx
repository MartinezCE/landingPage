import React from "react";
import useContactForm from "./useContactForm";

const FIELD =
  "border-0 border-b border-[#c6bcbc77] bg-transparent text-base text-white outline-none focus:border-lime-400";
const PADDED = `${FIELD} px-[0.3em] py-[0.6em]`;

const Field = ({ id, label, children }) => (
  <div className="mb-4 flex flex-col items-start">
    <label htmlFor={id}>{label}</label>
    {children}
  </div>
);

const ContactForm = ({ className = "" }) => {
  const { form, isLoading, handleChange, handleSubmit } = useContactForm();
  const bind = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: handleChange,
    required: true,
  });

  return (
    <form className={`flex flex-col ${className}`} onSubmit={handleSubmit}>
      <Field id="name" label="Nombre:">
        <input {...bind("name")} className={PADDED} type="text" autoComplete="name" />
      </Field>
      <Field id="email" label="Email:">
        <input
          {...bind("email")}
          className={PADDED}
          type="email"
          autoComplete="email"
          placeholder="tumail@gmail.com"
        />
      </Field>
      <Field id="tipoConsulta" label="Tipo de entrenamiento:">
        <select {...bind("tipoConsulta")} className={`${PADDED} w-full`}>
          <option value="">Seleccione un tipo de entrenamiento</option>
          <option value="grupal">Grupal</option>
          <option value="personalizado">Personalizado</option>
        </select>
      </Field>
      <Field id="message" label="Mensaje:">
        <textarea
          {...bind("message")}
          className={`${FIELD} mt-[18px] w-full resize-none`}
          rows={2}
          placeholder="Me gustaría saber tarifas y horarios ..."
        />
      </Field>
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
        className="h-12 w-[120px] border border-[#c6bcbc77] text-white hover:border-lime-400 hover:text-lime-400 disabled:opacity-50"
        type="submit"
        disabled={isLoading}
      >
        {isLoading ? "Enviando..." : "Enviar"}
      </button>
    </form>
  );
};

export default ContactForm;
