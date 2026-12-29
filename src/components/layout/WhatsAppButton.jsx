import React from "react";
import { BsWhatsapp } from "react-icons/bs";
import { links } from "../../content/site";
import ExternalLink from "../ui/ExternalLink";

const WhatsAppButton = () => (
  <ExternalLink
    className="fixed bottom-[100px] right-5 z-[9999] h-[60px] w-[60px] rounded-full bg-[green] text-white"
    href={links.whatsapp}
    aria-label="Escribinos por WhatsApp"
  >
    <BsWhatsapp size="100%" aria-hidden="true" />
  </ExternalLink>
);

export default WhatsAppButton;
