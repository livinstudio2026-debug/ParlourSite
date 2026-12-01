import { defineConfig, loadEnv } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Fills in canonical / og:url / og:image with the REAL site address at build time.
 * Order of lookup:
 *   1. VITE_SITE_URL           (set it yourself, e.g. https://lushglow.vercel.app)
 *   2. VERCEL_PROJECT_PRODUCTION_URL (Vercel sets this automatically)
 * Without an address these tags are left out rather than pointing to a fake domain.
 */
function siteUrlTags(siteUrl: string): Plugin {
  return {
    name: "site-url-tags",
    transformIndexHtml(html) {
      if (!siteUrl) {
        console.warn("\n[site-url-tags] No site URL found, so share-preview image/url tags were skipped.\n" +
          "  Set VITE_SITE_URL=https://your-domain in Vercel → Settings → Environment Variables.\n");
        return html.replace("<!--SITE_URL_TAGS-->", "");
      }
      const tags = [
        `<link rel="canonical" href="${siteUrl}/" />`,
        `<meta property="og:url" content="${siteUrl}/" />`,
        `<meta property="og:image" content="${siteUrl}/og-image.jpg" />`,
        `<meta name="twitter:image" content="${siteUrl}/og-image.jpg" />`,
      ].join("\n  ");
      return html.replace("<!--SITE_URL_TAGS-->", tags);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const raw =
    env.VITE_SITE_URL ||
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "");
  const siteUrl = raw.replace(/\/+$/, "");

  return {
    plugins: [react(), tailwindcss(), siteUrlTags(siteUrl)],
    build: {
      chunkSizeWarningLimit: 700,
    },
  };
});
