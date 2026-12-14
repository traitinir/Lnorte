import sharp from "sharp";
import { mkdirSync } from "node:fs";

const source = "brand-source/lnorte-logo-source.png";
mkdirSync("public/brand", { recursive: true });

await sharp(source)
  .trim({ threshold: 1 })
  .resize({ width: 720, withoutEnlargement: true })
  .png({ compressionLevel: 9, palette: true, colors: 256, quality: 92 })
  .toFile("public/brand/lnorte-logo.png");

const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let y = 0; y < info.height; y += 1) {
  for (let x = 0; x < info.width; x += 1) {
    const i = (y * info.width + x) * 4;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    let keep = true;
    if (x > 500) keep = false;
    else if (x > 320) keep = b > 120 && b > r * 1.45 && b > g * 1.08;
    if (data[i + 3] < 8) keep = false;
    if (!keep) data[i + 3] = 0;
  }
}

let markBuffer = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
  .trim({ threshold: 1 })
  .png({ compressionLevel: 9 })
  .toBuffer();

// El logotipo incluye un pequeño trazo de la línea de "Telecomunicaciones".
// Eliminamos la franja inferior para dejar únicamente el símbolo.
const markRaw = await sharp(markBuffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const markHeight = markRaw.info.height;
const cutoff = markHeight - 28;
for (let y = cutoff; y < markHeight; y += 1) {
  for (let x = 0; x < markRaw.info.width; x += 1) {
    const i = (y * markRaw.info.width + x) * 4;
    markRaw.data[i + 3] = 0;
  }
}
markBuffer = await sharp(markRaw.data, {
  raw: { width: markRaw.info.width, height: markRaw.info.height, channels: 4 },
})
  .trim({ threshold: 1 })
  .png({ compressionLevel: 9 })
  .toBuffer();

const markMeta = await sharp(markBuffer).metadata();
console.log("mark trimmed", markMeta.width, markMeta.height);
await sharp(markBuffer)
  .resize({ width: 640 })
  .png({ compressionLevel: 9, palette: true, colors: 256, quality: 95 })
  .toFile("public/brand/lnorte-mark.png");

const markForIcon = await sharp(markBuffer).resize({ width: 760 }).png().toBuffer();

const iconBackground = Buffer.from(`
<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="120" y1="100" x2="900" y2="920" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F8FDFF"/>
      <stop offset="0.55" stop-color="#E7F7FF"/>
      <stop offset="1" stop-color="#D8F1FF"/>
    </linearGradient>
  </defs>
  <rect width="1024" height="1024" rx="220" fill="url(#bg)"/>
  <rect x="24" y="24" width="976" height="976" rx="200" fill="none" stroke="#0A7BC4" stroke-opacity="0.13" stroke-width="8"/>
</svg>`);

const appIconPath = "brand-source/app-icon-1024.png";
await sharp(iconBackground)
  .composite([{ input: markForIcon, gravity: "center" }])
  .png({ compressionLevel: 9 })
  .toFile(appIconPath);

for (const [file, size] of [
  ["favicon-32.png", 32],
  ["apple-touch-icon.png", 180],
  ["favicon-192.png", 192],
  ["favicon-512.png", 512],
]) {
  await sharp(appIconPath)
    .resize(size, size, { fit: "cover" })
    .png({ compressionLevel: 9, palette: size <= 192, colors: 256, quality: 95 })
    .toFile(`public/${file}`);
}

console.log("brand assets generated: logo, mark, favicons and Apple touch icon");
