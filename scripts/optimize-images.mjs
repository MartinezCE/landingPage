// Genera AVIF y WebP en varios anchos a partir de assets/images.
// Uso: npm run images (los resultados se commitean).
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE = "assets/images";
const OUTPUT = "public/img/optimized";
const MANIFEST = "src/content/images.json";
const WIDTHS = [480, 960, 1600];
// Recortes verticales para pantallas angostas (mismo encuadre que object-fit: cover).
const PORTRAIT = { banner: { ratio: 9 / 16, widths: [480, 720] } };
const FORMATS = { avif: { quality: 50 }, webp: { quality: 72 } };

async function render(input, name, widths, ratio) {
  const { width, height } = await sharp(input).rotate().metadata();
  const sizes = widths.filter((w) => w <= width);
  for (const w of sizes) {
    const resize = ratio
      ? { width: w, height: Math.round(w / ratio), fit: "cover" }
      : { width: w };
    for (const [format, options] of Object.entries(FORMATS)) {
      await sharp(input)
        .rotate()
        .resize(resize)
        .toFormat(format, options)
        .toFile(path.join(OUTPUT, `${name}-${w}.${format}`));
    }
  }
  const largest = sizes[sizes.length - 1];
  return {
    widths: sizes,
    width: largest,
    height: Math.round(ratio ? largest / ratio : (largest * height) / width),
  };
}

await rm(OUTPUT, { recursive: true, force: true });
await mkdir(OUTPUT, { recursive: true });
await mkdir(path.dirname(MANIFEST), { recursive: true });

const manifest = {};
for (const file of (await readdir(SOURCE)).sort()) {
  const name = path.parse(file).name.toLowerCase();
  const input = path.join(SOURCE, file);
  manifest[name] = await render(input, name, WIDTHS);
  if (PORTRAIT[name]) {
    const { widths, ratio } = PORTRAIT[name];
    manifest[`${name}-portrait`] = await render(input, `${name}-portrait`, widths, ratio);
  }
}
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Imágenes generadas en ${OUTPUT}`);
