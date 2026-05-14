import { CORMORA_APP_SITE_URL, CORMORA_MARKETING_SITE_URL } from "@/lib/site";

const orgId = `${CORMORA_MARKETING_SITE_URL}/`;
const appId = `${CORMORA_APP_SITE_URL}/`;

/** Schema.org JSON-LD (WebSite + Organization + SoftwareApplication) — rodapé da landing. */
export const cormoraJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${CORMORA_MARKETING_SITE_URL}/#website`,
      name: "Cormora",
      url: CORMORA_MARKETING_SITE_URL,
      inLanguage: "pt-BR",
      publisher: { "@id": orgId },
    },
    {
      "@type": "Organization",
      "@id": orgId,
      name: "Cormora",
      legalName: "Cormora.",
      url: CORMORA_MARKETING_SITE_URL,
      logo: `${CORMORA_MARKETING_SITE_URL}/svg/Icons/Logo/cormora-logo.svg`,
      description:
        "O Cormora é um SaaS para agências de viagens e consultores de turismo criarem, editarem e apresentarem roteiros e orçamentos personalizados em propostas online, reunindo fotos, mapas e serviços organizados por dia em uma experiência mais clara, visual e encantadora para o cliente.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Niterói",
        addressRegion: "RJ",
        addressCountry: "BR",
      },
      sameAs: [
        "https://www.instagram.com/cormora",
        "https://www.linkedin.com/company/cormora",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": appId,
      name: "Cormora",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "SaaS para agências de viagens",
      operatingSystem: "Web",
      url: CORMORA_APP_SITE_URL,
      description:
        "SaaS para agências de viagens criarem roteiros personalizados, orçamentos online e propostas comerciais para clientes.",
      creator: {
        "@id": orgId,
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "BRL",
        description: "Comece grátis",
      },
    },
  ],
};
