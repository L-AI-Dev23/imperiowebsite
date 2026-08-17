import type { MetadataRoute } from "next";

// ⚠️ Debe coincidir con SITE_URL en app/layout.tsx
const SITE_URL = "https://barberimperio.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}