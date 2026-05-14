import type { MetadataRoute } from "next";

import { CORMORA_MARKETING_SITE_URL } from "@/lib/site";

/** Sitemap mínimo da landing; `lastModified` reflecte o build/deploy actual. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: CORMORA_MARKETING_SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
