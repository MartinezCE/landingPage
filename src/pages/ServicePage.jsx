import React from "react";
import ExternalLink from "../components/ui/ExternalLink";
import ResponsiveImage from "../components/ui/ResponsiveImage";
import { links } from "../content/site";
import Contact from "../sections/Contact";

const ServicePage = ({ page }) => {
  const { pageTitle, image, paragraphs, extra } = page.service;

  return (
    <>
      <header className="relative mt-20 flex h-[60vh] items-end">
        <ResponsiveImage name={image} sizes="(max-width: 768px) 120vh, 100vw" priority />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="relative mx-auto w-full max-w-3xl p-4 text-4xl font-bold">
          {pageTitle}
        </h1>
      </header>

      <article className="mx-auto max-w-3xl space-y-4 whitespace-pre-line px-4 pt-10 text-lg">
        {paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        {extra && (
          <>
            <h2>{extra.heading}</h2>
            <p>{extra.text}</p>
          </>
        )}
        <ExternalLink
          className="inline-block border border-[#c6bcbc77] px-6 py-3 hover:border-lime-400 hover:text-lime-400"
          href={links.whatsapp}
        >
          Consultar por WhatsApp
        </ExternalLink>
      </article>

      <Contact />
    </>
  );
};

export default ServicePage;
