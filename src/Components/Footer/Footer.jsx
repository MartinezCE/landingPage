import React from "react";
import { FaWhatsapp, FaInstagram, FaRegMap } from "react-icons/fa";
import "./styles.css";

const SECTIONS = [
  { href: "#Personalizado", label: "Personalizado" },
  { href: "#Grupal", label: "Grupal" },
  { href: "#FullBody", label: "Full body" },
  { href: "#StrengthTraining", label: "Strength training" },
  { href: "#about", label: "Sobre mí" },
  { href: "#Contact", label: "Contactame" },
];

const SOCIAL = [
  {
    href: "https://goo.gl/maps/Dj7phrSsEL5DM1TM9",
    label: "Ver ubicación en Google Maps",
    Icon: FaRegMap,
  },
  {
    href: "https://instagram.com/entrenamientosnano?igshid=MzRlODBiNWFlZA==",
    label: "Instagram",
    Icon: FaInstagram,
  },
  { href: "https://walink.co/303348", label: "WhatsApp", Icon: FaWhatsapp },
];

const Footer = () => {
  return (
    <footer className="footer">
      <section className="secciones">
        <ul>
          {SECTIONS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="logo">
        <a href="#inicio">
          <img
            src="/img/logo2.png"
            alt="Logo de Entrenamientos Nano"
            width={240}
            height={102}
          />
        </a>

        <ul className="redes">
          {SOCIAL.map(({ href, label, Icon }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <Icon size={30} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </footer>
  );
};

export default Footer;
