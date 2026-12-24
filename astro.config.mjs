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
  // Old URLs. The pitch v4 redesign (2026-12-17) folded the Platform sub-pages into anchors on
  // /platform. The one-stop redesign (2026-12-24) points the old /solve and /use-cases pages at
  // the matching /solutions page.
  redirects: {
    "/products": "/platform",
    "/products/asm": "/platform",
    "/products/ctem": "/platform",
    "/pricing": "/services",
    "/platform/tour": "/platform#example",
    "/platform/discover": "/platform#find",
    "/platform/validate": "/platform#prove",
    "/platform/mobilise": "/platform#mobilise",
    "/platform/safety": "/platform#safety",
    "/platform/integrations": "/platform#integrations",
    "/platform/roadmap": "/platform#status",
    "/solve/ai-exposure": "/solutions/ai-security",
    "/solve/exploitability": "/solutions/alerts-to-fixes",
    "/solve/remediation": "/solutions/alerts-to-fixes",
    "/use-cases/audit-compliance": "/solutions/proof-for-customers",
    "/use-cases/pre-launch": "/services",
    "/use-cases/enterprise-deals": "/solutions/proof-for-customers",
    "/use-cases/ai-features": "/solutions/ai-security",
    "/use-cases/cloud-migration": "/services/cloud",
    "/use-cases/ransomware-readiness": "/services/internal-network-ad",
    "/industries/banking": "/services",
    "/industries/healthcare": "/services",
    "/industries/fintech": "/#who",
    "/industries/saas": "/#who",
    "/solutions": "/#problems",
    "/services/managed-security": "/managed-security",
  },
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
