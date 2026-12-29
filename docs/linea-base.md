# Línea base (antes de las mejoras)

Build de producción servido en local con gzip. Lighthouse 12, perfil mobile.

| Métrica | Valor |
|---|---|
| Rendimiento | 73 |
| Accesibilidad | 63 |
| Buenas prácticas | 100 |
| SEO | 100 |
| FCP | 1,9 s |
| LCP | 11,4 s |
| TBT | 80 ms |
| CLS | 0 |
| Peso total transferido | 10.636 KiB |
| JS (gzip) | 157,5 KB |
| CSS (gzip) | 5,9 KB |

Otros datos: 11 warnings de ESLint en el build, 82 avisos de `npm audit` (casi todo en la cadena de `react-scripts`) y scroll horizontal en 360 px.

El puntaje SEO de Lighthouse solo revisa lo básico: no mide Open Graph, datos estructurados ni contenido sin JavaScript.

## Resultado después de H0 a H5

Misma medición local. Falta repetirla sobre el sitio publicado.

| Métrica | Antes | Después (inicio) |
|---|---|---|
| Rendimiento | 73 | 99 |
| Accesibilidad | 63 | 100 |
| LCP | 11,4 s | 2,1 s |
| Peso total transferido | 10.636 KiB | 509 KiB |
| JS inicial (gzip) | 157,5 KB | 59,5 KB |

El puntaje de accesibilidad es automático: no reemplaza una prueba con teclado y lector de pantalla.
