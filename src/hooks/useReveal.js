import { useEffect, useRef } from "react";

/**
 * Anima al entrar en pantalla los hijos con data-reveal.
 * El contenido solo se oculta desde JS: sin JS o con
 * "reducir movimiento" queda siempre visible.
 */
export default function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion || !window.IntersectionObserver) return undefined;

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -120px 0px" }
    );

    ref.current.querySelectorAll("[data-reveal]").forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add("reveal-pending");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return ref;
}
