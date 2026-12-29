import React from "react";
import { FaInstagram, FaRegMap, FaWhatsapp } from "react-icons/fa";
import { links, site } from "../../content/site";
import { services } from "../../content/services";
import ExternalLink from "../ui/ExternalLink";

const sections = [
  ...[...services]
    .sort((a, b) => a.footerOrder - b.footerOrder)
    .map(({ id, title }) => ({ href: `#${id}`, label: title })),
  { href: "#Contact", label: "Contactame" },
];

const social = [
  { href: links.maps, label: "Ver ubicación en Google Maps", Icon: FaRegMap },
  { href: links.instagram, label: "Instagram", Icon: FaInstagram },
  { href: links.whatsapp, label: "WhatsApp", Icon: FaWhatsapp },
];

const Footer = () => (
  <footer className="mx-5 mt-5 flex flex-col items-center p-4 md:flex-col-reverse">
    <ul className="flex w-full flex-col text-center text-muted md:mt-6 md:w-auto md:flex-row md:gap-5">
      {sections.map(({ href, label }) => (
        <li key={href} className="border-b border-[grey] py-5 md:border-0 md:py-0">
          <a href={href}>{label}</a>
        </li>
      ))}
    </ul>

    <div className="m-12 flex flex-col items-center md:mx-auto md:my-0">
      <a href="#inicio">
        <img
          src={site.footerLogo.src}
          alt={`Logo de ${site.name}`}
          width={site.footerLogo.width}
          height={site.footerLogo.height}
          loading="lazy"
        />
      </a>
      <ul className="mt-8 flex gap-5">
        {social.map(({ href, label, Icon }) => (
          <li key={href}>
            <ExternalLink href={href} aria-label={label}>
              <Icon size={30} aria-hidden="true" />
            </ExternalLink>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
