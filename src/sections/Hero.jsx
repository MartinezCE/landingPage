import React from "react";
import ResponsiveImage from "../components/ui/ResponsiveImage";
import { hero } from "../content/site";

const Hero = () => (
  <section id="inicio" className="relative mt-20 h-screen w-full max-[425px]:mt-0">
    <ResponsiveImage name="banner" portrait="banner-portrait" sizes="100vw" priority />
    <div className="relative h-screen w-full bg-black/50" />
    {/* 50% de la pantalla, descontando el margen del nav */}
    <h1 className="absolute left-0 top-[calc(50vh-80px)] p-2.5 text-[42px] font-bold max-[425px]:left-[5%] max-[425px]:top-[35%] max-[425px]:text-left max-[425px]:text-[32px]">
      {hero.title}
    </h1>
  </section>
);

export default Hero;
