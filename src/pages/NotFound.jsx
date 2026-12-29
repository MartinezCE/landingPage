import React from "react";

const NotFound = () => (
  <section className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-4 pt-20 text-center">
    <h1 className="text-4xl font-bold">Página no encontrada</h1>
    <a className="underline hover:text-lime-400" href="/">
      Volver al inicio
    </a>
  </section>
);

export default NotFound;
