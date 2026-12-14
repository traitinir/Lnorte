import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";
import { existsSync } from "node:fs";
import { unlink } from "node:fs/promises";
import { chromium } from "playwright-core";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const template = pathToFileURL(resolve(root, "scripts/og-template.html")).href;
const pngPath = resolve(root, "public/og-image-source.png");
const jpgPath = resolve(root, "public/og-image.jpg");

const browserCandidates = [
  process.env.PLAYWRIGHT_BROWSER,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const browserPath = browserCandidates.find((candidate) => existsSync(candidate));
if (!browserPath) {
  throw new Error(
    "No se encontró Chrome o Edge. Define PLAYWRIGHT_BROWSER con la ruta del ejecutable para regenerar og-image.jpg.",
  );
}

const browser = await chromium.launch({ executablePath: browserPath, headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(template, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: pngPath, type: "png" });
await browser.close();

const info = await sharp(pngPath)
  .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4" })
  .toFile(jpgPath);

await unlink(pngPath);

console.log(`created public/og-image.jpg (${info.width}x${info.height}, ${info.size} bytes)`);
