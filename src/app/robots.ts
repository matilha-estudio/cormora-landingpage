import type { MetadataRoute } from "next";

import { CORMORA_MARKETING_SITE_URL } from "@/lib/site";

/**
 * Robots da landing: permitir indexação da raiz; `disallow` reservado a rotas que não devem ser crawladas.
 * Não substitui controlos de acesso no servidor. `/_next/` não deve ser bloqueado (assets estáticos).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${CORMORA_MARKETING_SITE_URL}/sitemap.xml`,
    host: CORMORA_MARKETING_SITE_URL,
  };
}
