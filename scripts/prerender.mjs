import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const templatePath = resolve(root, "dist/index.html");
const serverEntry = resolve(root, ".ssr/entry-server.js");

const template = await readFile(templatePath, "utf8");
const { render } = await import(`${pathToFileURL(serverEntry).href}?t=${Date.now()}`);
const appHtml = render();

if (!template.includes('<div id="root"></div>')) {
  throw new Error("No se encontró el contenedor #root vacío en dist/index.html");
}

const output = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
await writeFile(templatePath, output, "utf8");

console.log(`prerender complete: ${appHtml.length.toLocaleString("es-CO")} bytes of static HTML`);
