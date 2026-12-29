import React from "react";
import { mainNav, site } from "../../content/site";

const Nav = () => (
  <nav className="fixed top-0 z-[999] flex h-20 w-full flex-row flex-wrap items-center justify-center bg-black/50 sm:justify-around">
    <a href="#inicio">
      <img
        src={site.logo.src}
        alt={`Logo de ${site.name}`}
        width={site.logo.width}
        height={site.logo.height}
      />
    </a>
    <ul className="hidden flex-row flex-wrap gap-5 sm:flex">
      {mainNav.map(({ label, href }) => (
        <li key={href}>
          <a href={href}>{label}</a>
        </li>
      ))}
    </ul>
  </nav>
);

export default Nav;
