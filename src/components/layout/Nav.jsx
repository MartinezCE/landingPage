import React, { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { mainNav, site } from "../../content/site";

const Nav = () => {
  const [open, setOpen] = useState(false);
  const Icon = open ? FaTimes : FaBars;

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = ({ key }) => key === "Escape" && setOpen(false);
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <nav className="fixed top-0 z-[999] flex h-20 w-full flex-row items-center justify-between bg-black/50 px-4 sm:justify-around">
      <a href="/">
        <img
          src={site.logo.src}
          alt={`Logo de ${site.name}`}
          width={site.logo.width}
          height={site.logo.height}
        />
      </a>
      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center sm:hidden"
        aria-expanded={open}
        aria-controls="menu"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen(!open)}
      >
        <Icon size={26} aria-hidden="true" />
      </button>
      <ul
        id="menu"
        className={`${
          open ? "flex" : "hidden"
        } absolute left-0 top-20 w-full flex-col items-center bg-black/95 py-2 sm:static sm:flex sm:w-auto sm:flex-row sm:gap-5 sm:bg-transparent sm:py-0`}
      >
        {mainNav.map(({ label, href }) => (
          <li key={href}>
            <a className="block py-3 sm:py-0" href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
