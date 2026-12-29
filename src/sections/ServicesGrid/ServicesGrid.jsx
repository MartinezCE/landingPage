import React from "react";
import { services } from "../../content/services";
import useReveal from "../../hooks/useReveal";
import ServiceTile from "./ServiceTile";
import "./services-grid.css";

const ServicesGrid = () => {
  const gridRef = useReveal();

  return (
    <section id="entrenamientos" className="services-grid" ref={gridRef}>
      {services.map((service) => (
        <ServiceTile key={service.id} service={service} />
      ))}
    </section>
  );
};

export default ServicesGrid;
