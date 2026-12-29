# Entrenamientos Nano

Web de Entrenamientos Nano. React 18, Create React App y Tailwind 3; se publica en Vercel.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm ci` | Instala dependencias (Node 24) |
| `npm start` | Desarrollo en http://localhost:3000 |
| `npm test -- --watchAll=false` | Tests |
| `npm run build` | Build de producción en `build/` |
| `npm run images` | Regenera las imágenes optimizadas |

## Estructura

```
src/
  content/     textos, links y servicios (empezar por acá)
  components/  ui/ (piezas reutilizables) y layout/ (nav, footer, WhatsApp)
  features/    contact/ (formulario, estado y envío)
  sections/    bloques de página (hero, grilla, contacto)
  pages/       páginas
```

## Tareas frecuentes

- **Cambiar un texto o link:** `src/content/site.js` o `src/content/services.js`.
- **Cambiar o sumar una foto:** dejar el original en `assets/images/`, correr `npm run images` y commitear `public/img/optimized` y `src/content/images.json`.
- **Sumar un servicio:** agregarlo en `src/content/services.js`. La grilla tiene áreas fijas: un bloque nuevo también necesita su área en `src/sections/ServicesGrid/services-grid.css`.

## Formulario

Se envía con FormSubmit desde `src/features/contact/contactService.js`. La variable `REACT_APP_FORM_ENDPOINT` cambia el destino (conviene usar el alias aleatorio de FormSubmit para no exponer el email).

Los tests simulan el envío: no mandan mails.

## Páginas y SEO

Las URLs salen de `src/content/pages.js` y `services.js`. Después del build, `scripts/prerender.mjs` genera un HTML por página, `404.html`, `sitemap.xml` y `robots.txt`.

El dominio se toma de `SITE_URL` (por ejemplo `SITE_URL=midominio.com`) y, si no está, de la variable de Vercel `VERCEL_PROJECT_PRODUCTION_URL`.

## Medición

`src/analytics.js` carga Vercel Web Analytics y Speed Insights (hay que activarlos en el panel del proyecto). Los eventos `contacto_enviado` y `whatsapp_click` son eventos personalizados, que Vercel solo registra en planes pagos.
