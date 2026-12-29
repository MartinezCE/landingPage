import React from "react";
import ResponsiveImage from "../components/ui/ResponsiveImage";
import { hero } from "../content/site";

const Hero = () => (
  <section id="inicio" className="relative mt-20 h-screen w-full max-[425px]:mt-0">
    <ResponsiveImage name="banner" portrait="banner-portrait" sizes="100vw" priority />
    <div className="relative h-screen w-full bg-black/50" />
    {/* 50% de la pantalla, descontando el margen del nav */}
    <div className="absolute left-0 top-[calc(50vh-80px)] p-2.5 max-[425px]:left-[5%] max-[425px]:top-[35%]">
      <h1 className="text-[42px] font-bold max-[425px]:text-[32px]">{hero.title}</h1>
      <a
        className="mt-6 inline-block bg-lime-400 px-6 py-3 text-lg font-bold text-black hover:bg-lime-300"
        href={hero.cta.href}
      >
        {hero.cta.label}
      </a>
    </div>
  </section>
);

export default Hero;
