// Corre después de "npm run build": genera un HTML por página,
// con sus metadatos, más sitemap.xml y robots.txt.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { build } from "esbuild";

const OUT = "build";
const BUNDLE = path.resolve("node_modules/.cache/prerender/server.cjs");

// SITE_URL manda; en Vercel alcanza con la variable de sistema.
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = host ? `https://${host.replace(/^https?:\/\//, "").replace(/\/+$/, "")}` : "";

process.env.NODE_ENV = "production";
await build({
  entryPoints: ["src/entry-server.js"],
  outfile: BUNDLE,
  bundle: true,
  platform: "node",
  format: "cjs",
  jsx: "automatic",
  loader: { ".js": "jsx", ".css": "empty" },
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
});
const server = createRequire(import.meta.url)(BUNDLE);

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function head(page) {
  const tags = [
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="es_AR">`,
    `<meta property="og:site_name" content="${escape(server.site.name)}">`,
    `<meta property="og:title" content="${escape(page.title)}">`,
    `<meta property="og:description" content="${escape(page.description)}">`,
  ];
  if (page === server.notFound) {
    tags.push(`<meta name="robots" content="noindex">`);
  } else if (siteUrl) {
    const url = siteUrl + page.path;
    const width = server.images[page.image].width;
    const image = `${siteUrl}/img/optimized/${page.image}-${width}.webp`;
    const business = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: server.site.name,
      url: siteUrl + "/",
      image,
      hasMap: server.links.maps,
      sameAs: [server.links.instagram],
    };
    tags.push(
      `<link rel="canonical" href="${url}">`,
      `<meta property="og:url" content="${url}">`,
      `<meta property="og:image" content="${image}">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<script type="application/ld+json">${JSON.stringify(business)}</script>`
    );
  }
  return tags.join("");
}

function fill(template, page) {
  // Se usan funciones para que "$" en el contenido no se interprete.
  const replace = (html, pattern, value) => {
    if (!pattern.test(html)) throw new Error(`Falta ${pattern} en index.html`);
    return html.replace(pattern, () => value);
  };
  let html = replace(template, /<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`);
  html = replace(html, /<meta name="description" content="[^"]*"\/?>/, `<meta name="description" content="${escape(page.description)}">`);
  html = replace(html, /<\/head>/, `${head(page)}</head>`);
  return replace(html, /<div id="root"><\/div>/, `<div id="root" data-path="${page.path}">${server.render(page.path)}</div>`);
}

const template = await readFile(path.join(OUT, "index.html"), "utf8");

for (const page of server.pages) {
  const dir = path.join(OUT, page.path);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), fill(template, page));
}
await writeFile(path.join(OUT, "404.html"), fill(template, server.notFound));

if (siteUrl) {
  const urls = server.pages.map((p) => `<url><loc>${siteUrl}${p.path}</loc></url>`).join("");
  await writeFile(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`);
  await writeFile(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
} else {
  console.warn("Sin SITE_URL: se omiten canonical, og:image, datos estructurados y sitemap.");
}
await rm(path.dirname(BUNDLE), { recursive: true, force: true });
console.log(`Prerender: ${server.pages.length} páginas y 404.`);
