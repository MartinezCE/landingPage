import React from "react";
import ExternalLink from "../components/ui/ExternalLink";
import { links } from "../content/site";
import ContactForm from "../features/contact/ContactForm";

const COLUMN = "w-2/4 p-12 max-[425px]:w-full";

const Contact = () => (
  <section id="Contact" className="my-20 flex w-full flex-col items-center">
    <h2>Contactame</h2>
    <p className="my-8 text-center text-lg">
      Comienza tu viaje hacia un cuerpo más fuerte y en forma hoy mismo.
    </p>

    <div className="flex w-4/5 flex-row justify-center border border-[rgba(116,120,130,0.65)] bg-[rgba(153,160,180,0.34)] shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[5px] max-[425px]:flex-col-reverse">
      <ContactForm className={COLUMN} />
      <div className={`bg-sky-950 ${COLUMN}`}>
        <h2>Contacto</h2>
        <p className="mt-6 text-lg">
          Podés contactarme fácilmente a través de{" "}
          <ExternalLink className="hover:text-teal-500" href={links.instagram}>
            Instagram (@entrenamientosNano)
          </ExternalLink>{" "}
          o{" "}
          <ExternalLink className="hover:text-teal-500" href={links.whatsapp}>
            WhatsApp
          </ExternalLink>
          . <br />
          También podés utilizar el formulario adjunto para enviarme un mensaje
          directamente. <br />
          ¡Espero saber que querés empezar tu cambio físico hoy!
        </p>
      </div>
    </div>
  </section>
);

export default Contact;
