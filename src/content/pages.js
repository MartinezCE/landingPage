// Una entrada por URL. El prerender genera un HTML para cada una.
import { services } from "./services";
import { site } from "./site";

export const home = {
  path: "/",
  title: `${site.name} | Entrenamiento personalizado y grupal`,
  description: "Cambiá y mejorá tus hábitos, cuerpo y vida ahora. Entrenamiento personalizado y grupal con Entrenamientos Nano.",
  image: "banner",
};

export const notFound = {
  path: "/404",
  title: `Página no encontrada | ${site.name}`,
  description: "La página que buscás no existe.",
  image: "banner",
};

export const servicePages = services.map((service) => ({
  path: service.path,
  title: `${service.pageTitle} | ${site.name}`,
  description: service.description,
  image: service.image,
  service,
}));

export const pages = [home, ...servicePages];

export const findPage = (pathname) => {
  const path = pathname.replace(/\/+$/, "") || "/";
  return pages.find((page) => page.path === path) || notFound;
};
