import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { writeFile } from "node:fs/promises";
import { fileURLToPath, URL } from "node:url";
import { resolve } from "node:path";
import { SITE_ORIGIN } from "./src/data/site.js";
import { MANUFACTURING_PRODUCTS, PRODUCTS } from "./src/data/products.js";

function seoFilesPlugin() {
  return {
    name: "seo-files",
    apply: "build",
    async closeBundle() {
      const configuredUrl = process.env.VITE_SITE_URL ?? SITE_ORIGIN;
      const siteUrl = new URL(configuredUrl);
      if (siteUrl.origin !== SITE_ORIGIN || siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash) {
        throw new Error(`VITE_SITE_URL must be the canonical origin ${SITE_ORIGIN}.`);
      }

      const routes = [
        "/",
        "/about",
        "/products",
        "/manufacturing",
        "/projects",
        "/clients",
        "/career",
        "/contact",
        ...new Set([...PRODUCTS, ...MANUFACTURING_PRODUCTS].map(({ id }) => `/products/${id}`)),
      ];
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...routes.map((route) => `  <url><loc>${siteUrl.origin}${route}</loc></url>`),
        "</urlset>",
        "",
      ].join("\n");
      const sitemapPath = resolve(process.cwd(), "dist", "sitemap.xml");
      const robotsPath = resolve(process.cwd(), "dist", "robots.txt");

      await Promise.all([
        writeFile(sitemapPath, sitemap),
        writeFile(robotsPath, `User-agent: *\nAllow: /\nSitemap: ${siteUrl.origin}/sitemap.xml\n`),
      ]);
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFilesPlugin()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
