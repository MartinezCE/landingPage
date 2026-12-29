import { track } from "../../analytics";
import { useState } from "react";
import { showAlert } from "./alerts";
import { sendContactMessage } from "./contactService";

const EMPTY_FORM = {
  name: "",
  email: "",
  tipoConsulta: "",
  message: "",
  _honey: "",
};

export default function useContactForm() {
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
      showAlert("incomplete");
      return;
    }

    setIsLoading(true);
    try {
      await sendContactMessage(data);
      track("contacto_enviado", { tipo: data.tipoConsulta });
      setForm(EMPTY_FORM);
      showAlert("success");
    } catch (error) {
      showAlert("error");
    } finally {
      setIsLoading(false);
    }
  };

  return { form, isLoading, handleChange, handleSubmit };
}
