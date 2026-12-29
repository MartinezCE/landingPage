import React from "react";
import "./styles.css";
import { BsWhatsapp } from "react-icons/bs";

const Whatsapp = () => (
  <a
    className="whatsapp-container"
    href="https://walink.co/303348"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Escribinos por WhatsApp"
  >
    <BsWhatsapp size="100%" aria-hidden="true" />
  </a>
);

export default Whatsapp;
