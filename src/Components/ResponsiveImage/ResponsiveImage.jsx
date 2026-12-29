import React from "react";
import images from "../../content/images.json";
import "./styles.css";

const srcSet = (name, format) =>
  images[name].widths
    .map((width) => `/img/optimized/${name}-${width}.${format} ${width}w`)
    .join(", ");

const FORMATS = ["avif", "webp"];

/**
 * Imagen de fondo responsive. El contenedor necesita position: relative.
 * `portrait` es el nombre del recorte vertical para pantallas angostas.
 */
const ResponsiveImage = ({ name, sizes, portrait, priority = false }) => {
  const { widths, width, height } = images[name];

  return (
    <picture className="bg-picture">
      {portrait &&
        FORMATS.map((format) => (
          <source
            key={`${portrait}-${format}`}
            media="(max-width: 425px)"
            type={`image/${format}`}
            srcSet={srcSet(portrait, format)}
            sizes="100vw"
          />
        ))}
      {FORMATS.map((format) => (
        <source
          key={format}
          type={`image/${format}`}
          srcSet={srcSet(name, format)}
          sizes={sizes}
        />
      ))}
      <img
        src={`/img/optimized/${name}-${widths[widths.length - 1]}.webp`}
        alt=""
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        // React 18.2 solo reconoce el atributo en minúsculas.
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority={priority ? "high" : "auto"}
      />
    </picture>
  );
};

export default ResponsiveImage;
