import type { MetadataRoute } from "next";

// ⚠️ Debe coincidir con SITE_URL en app/layout.tsx
const SITE_URL = "https://imperiowebsite.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
