import React from "react";
import ResponsiveImage from "../../components/ui/ResponsiveImage";

const LEAD = "m-2 whitespace-pre-line p-2 text-center sm:text-lg";
const BODY = "m-2 whitespace-pre-line text-center";

const ServiceTile = ({ service }) => {
  const { id, title, image, sizes, area, reveal, paragraphs, extra, scrollable } =
    service;

  return (
    <div
      id={id}
      className={`service-tile service-tile--${area} grayscale hover:grayscale-0`}
      data-reveal={reveal}
    >
      <ResponsiveImage name={image} sizes={sizes} />
      <div className="service-tile__overlay" />
      <h2>{title}</h2>
      <div
        className={`service-tile__text ${
          scrollable ? "overflow-scroll sm:overflow-hidden" : ""
        }`}
      >
        {paragraphs.map((text, index) => (
          <p key={text} className={index === 0 ? LEAD : BODY}>
            {text}
          </p>
        ))}
        {extra && (
          <>
            <h2>{extra.heading}</h2>
            <p className={LEAD}>{extra.text}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default ServiceTile;
