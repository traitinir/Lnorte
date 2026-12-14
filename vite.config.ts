import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function resolveSiteUrl(): string {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const renderUrl = process.env.RENDER_EXTERNAL_URL;
  const raw =
    process.env.SITE_URL ||
    (vercelHost ? `https://${vercelHost}` : "") ||
    renderUrl ||
    "http://localhost:4173";
  return raw.replace(/\/+$/, "");
}

function lnorteSeo(siteUrl: string): Plugin {
  let isSsr = false;

  return {
    name: "lnorte-seo",
    apply: "build",
    configResolved(config) {
      isSsr = Boolean(config.build.ssr);
    },
    generateBundle() {
      if (isSsr) return;

      const sitemap = readFileSync(resolve("seo/sitemap.xml"), "utf8").replaceAll(
        "%SITE_URL%",
        siteUrl,
      );
      const robots = readFileSync(resolve("seo/robots.txt"), "utf8").replaceAll(
        "%SITE_URL%",
        siteUrl,
      );

      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = (env.SITE_URL || process.env.SITE_URL || resolveSiteUrl()).replace(
    /\/+$/,
    "",
  );
  const canonical = `${siteUrl}/`;

  return {
    plugins: [
      react(),
      tailwindcss(),
      lnorteSeo(siteUrl),
      {
        name: "lnorte-html-seo",
        transformIndexHtml(html) {
          return html
            .replaceAll("%SITE_URL%", siteUrl)
            .replaceAll("%CANONICAL%", canonical)
            .replaceAll("%OG_IMAGE%", `${siteUrl}/og-image.jpg`);
        },
      },
    ],
  };
});
