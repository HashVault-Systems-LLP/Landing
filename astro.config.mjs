import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField } from "astro/config";

export default defineConfig({
  site: "https://hashvaultsystems.com",
  // Every page is prerendered; only /api/contact runs on demand (prerender = false).
  output: "static",
  // Hosted on Vercel: the contact endpoint deploys as a serverless function.
  adapter: vercel(),
  // One product so far: /products lands on it. Pricing now lives on the services page.
  // /products/asm is the old URL from before the product moved from EASM to CTEM.
  redirects: { "/products": "/products/ctem", "/products/asm": "/products/ctem", "/pricing": "/services#pricing" },
  integrations: [react(), mdx(), sitemap()],
  env: {
    schema: {
      // Read at runtime on the server; the contact endpoint reports an error when it's missing.
      RESEND_API_KEY: envField.string({
        context: "server",
        access: "secret",
        optional: true,
      }),
      PUBLIC_POSTHOG_PROJECT_TOKEN: envField.string({
        context: "client",
        access: "public",
        optional: true,
      }),
      PUBLIC_POSTHOG_HOST: envField.string({
        context: "client",
        access: "public",
        optional: true,
      }),
    },
  },
  markdown: {
    shikiConfig: { theme: "github-dark-dimmed" },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
