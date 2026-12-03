// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// A static site served by GitHub Pages at the custom domain in `public/CNAME`,
// so it needs no base path.
export default defineConfig({
  site: "https://graftwood.dev",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
  },
});
