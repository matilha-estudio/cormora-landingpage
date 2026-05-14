import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Raleway } from "next/font/google";
import Script from "next/script";

import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { landing } from "@/content/landing";
import {
  CORMORA_APP_SITE_URL,
  CORMORA_MARKETING_SITE_URL,
  CORMORA_OG_IMAGE_ALT,
  CORMORA_OG_IMAGE_HEIGHT,
  CORMORA_OG_IMAGE_PATH,
  CORMORA_OG_IMAGE_WIDTH,
} from "@/lib/site";

import "./globals.css";

const GA_MEASUREMENT_ID = "G-8DPW4RRKJT";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-raleway",
});

const metaKeywords = [
  "Cormora",
  "SaaS para agências de viagens",
  "SaaS para turismo",
  "software SaaS para agência de viagens",
  "plataforma SaaS para turismo",
  "software para agência de viagens",
  "sistema para agência de turismo",
  "roteiros personalizados",
  "orçamentos personalizados",
  "orçamento de viagem",
  "roteiro de viagem",
  "proposta de viagem online",
  "proposta personalizada de viagem",
  "página de orçamento de viagem",
  "sistema de propostas para turismo",
  "plataforma para agências de viagem",
  "ferramenta para consultores de viagem",
  "planejamento de viagens",
  "orçamento com fotos e mapas",
  "roteiro com fotos e mapas",
  "orçamento online para cliente",
  "experiência do cliente em viagens",
  "tecnologia para agências de turismo",
  "gestão de propostas de viagem",
  "criar orçamento de viagem",
  "criar roteiro personalizado",
  "comparativo de propostas de viagem",
  "opções de orçamento de viagem",
] as const;

const defaultTitle =
  "Cormora | SaaS para Agências de Viagens com Roteiros e Orçamentos Personalizados";
const defaultDescription =
  "Com o Cormora, agências de viagem criam propostas personalizadas, visuais e fáceis de editar para encantar clientes antes mesmo da viagem começar.";

export const metadata: Metadata = {
  metadataBase: new URL(CORMORA_MARKETING_SITE_URL),
  title: { default: defaultTitle, template: "%s | Cormora" },
  description: defaultDescription,
  keywords: [...metaKeywords],
  applicationName: "Cormora",
  authors: [{ name: "Cormora", url: CORMORA_MARKETING_SITE_URL }],
  creator: "Cormora",
  publisher: "Cormora",
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: CORMORA_MARKETING_SITE_URL,
    siteName: "Cormora",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: CORMORA_OG_IMAGE_PATH,
        width: CORMORA_OG_IMAGE_WIDTH,
        height: CORMORA_OG_IMAGE_HEIGHT,
        alt: CORMORA_OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: CORMORA_OG_IMAGE_PATH,
        width: CORMORA_OG_IMAGE_WIDTH,
        height: CORMORA_OG_IMAGE_HEIGHT,
        alt: CORMORA_OG_IMAGE_ALT,
      },
    ],
  },
  icons: {
    icon: [{ url: "/images/favicon.ico", sizes: "any" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#361f63" },
    { media: "(prefers-color-scheme: dark)", color: "#361f63" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} ${raleway.variable} h-full antialiased`}
    >
      <head>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
        <link rel="dns-prefetch" href={CORMORA_APP_SITE_URL} />
        <link rel="preload" href={landing.hero.rightVisualSrc} as="image" fetchPriority="high" />
        <Script
          id="microsoft-clarity"
          strategy="beforeInteractive"
          type="text/javascript"
        >
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "wn0xomlnhn");`}
        </Script>
      </head>
      <body className="bg-background flex min-h-full flex-col font-[family-name:var(--font-raleway)] text-zinc-900">
        <a
          href="#conteudo-principal"
          className="pointer-events-none fixed left-4 top-4 z-[500] rounded-md bg-white px-4 py-3 text-sm font-semibold text-zinc-900 opacity-0 shadow-lg outline-none ring-2 ring-transparent transition-opacity focus:pointer-events-auto focus:opacity-100 focus-visible:ring-[#502E94] motion-reduce:transition-none"
        >
          Ir para o conteúdo principal
        </a>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
