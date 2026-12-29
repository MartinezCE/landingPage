// Vercel Web Analytics y Speed Insights, sin paquetes npm: sus scripts los
// sirve Vercel una vez activados en el panel del proyecto.
import { links } from "./content/site";

const LOCAL_HOSTS = ["localhost", "127.0.0.1", "[::1]"];
const SCRIPTS = ["/_vercel/insights/script.js", "/_vercel/speed-insights/script.js"];

export const track = (name, data) => window.va?.("event", { name, data });

export function startAnalytics() {
  if (LOCAL_HOSTS.includes(window.location.hostname)) return;

  // Cola para los eventos previos a la carga del script.
  window.va = window.va || ((...args) => (window.vaq = window.vaq || []).push(args));
  SCRIPTS.forEach((src) => {
    const script = document.createElement("script");
    script.src = src;
    script.defer = true;
    document.head.appendChild(script);
  });
  document.addEventListener("click", ({ target }) => {
    if (target.closest?.(`a[href="${links.whatsapp}"]`)) track("whatsapp_click");
  });
}
