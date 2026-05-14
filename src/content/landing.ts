import type { ScrollSwapItem } from "@/components/animations";
import { CORMORA_APP_SITE_URL } from "@/lib/site";

/** Destino dos CTAs «Comece grátis» na landing (= `CORMORA_APP_SITE_URL`). */
const CTA_APP_HREF = CORMORA_APP_SITE_URL;

/** Altura em px comum aos dois WebP em `public/images/section-03/` (larguras intrínsecas diferem). */
const SECTION_3_SCREENSHOT_HEIGHT_PX = 4675;

/** Conteúdo da home — especificação em `docs/brief-layout-v1.md` na raiz do projeto LP-Cormora. */
export const landing = {
  hero: {
    id: "hero",
    logoSrc: "/svg/Icons/Logo/cormora-logo.svg",
    logoAlt: "Cormora",
    /** Fundo decorativo da hero (parallax). */
    pinBackgroundSrc: "/svg/cormora-pins-2.svg",
    /** Mockup coluna direita — proporção vem do ficheiro (PNG/SVG). */
    rightVisualSrc: "/images/hero/app-cormora-com-br-view-itinerary.webp",
    rightVisualAlt: "Pré-visualização do itinerário no app Cormora",
    headline: {
      line1: "Menos rotina,",
      line2: "mais roteiros!",
    },
    subline:
      "Com o Cormora, você cria uma experiência incrível antes mesmo da viagem começar.",
    cta: { label: "Comece grátis", href: CTA_APP_HREF },
  },
  section1: {
    headline: "É sobre se imaginar na viagem antes de comprá-la.",
    cta: { label: "Comece grátis", href: CTA_APP_HREF },
    imageSrc: "/images/section-01/cormora-servico-passeios.webp",
    imageAlt: "Serviço de passeios Cormora",
    imageWidth: 718,
    imageHeight: 999,
  },
  section2: {
    title: "Roteiros e orçamentos personalizados",
    lede:
      "Com o Cormora, planeje viagens especiais com serviços organizados por dia, fotos, mapas, descrições e todos os detalhes importantes em uma proposta visual e uma experiência encantadora.",
    cta: { label: "Comece grátis", href: CTA_APP_HREF },
    /** Fundo decorativo com parallax (mesmo padrão que `hero.pinBackgroundSrc`). */
    patternBackgroundSrc: "/svg/cormora-padroes.svg",
    /** Coluna direita (`lg+`): pilha com scrub ao scroll — ordem = 1.º em destaque. */
    stackSlides: [
      {
        src: "/images/section-02/cormora-conheca-mais-sobre-o-destino.webp",
        alt: "Conheça mais sobre o destino da viagem no Cormora",
      },
      {
        src: "/images/section-02/cormora-midias-mapas-indicacoes.webp",
        alt: "Mídias, mapas e indicações na proposta Cormora",
      },
      {
        src: "/images/section-02/cormora-midias-mapas.webp",
        alt: "Mapas e mídias no roteiro Cormora",
      },
    ],
  },
  section3: {
    title: "Um roteiro incrível merece uma página encantadora",
    body: "Apresente a viagem em uma página personalizada, clara e fácil de acessar, feita para encantar desde o primeiro clique.",
    /** ms com só a 1.ª imagem visível antes da transição animada para a 2.ª. */
    firstImageHoldMs: 3500,
    images: [
      {
        src: "/images/section-03/cormora-com-br-roteiro-portugal.webp",
        alt: "Roteiro Portugal no app Cormora (app.cormora.com.br)",
        width: 1332,
        height: SECTION_3_SCREENSHOT_HEIGHT_PX,
      },
      {
        src: "/images/section-03/cormora-orcamento.webp",
        alt: "Orçamento e proposta visual no Cormora",
        width: 1440,
        height: SECTION_3_SCREENSHOT_HEIGHT_PX,
      },
    ],
  },
  section4: {
    title: "Edite sem complicação",
    body: "Ajuste informações diretamente no modo de visualização do orçamento. Assim, você acompanha como a proposta aparece para o cliente enquanto adiciona, remove ou edita conteúdos do roteiro ou orçamento.",
    carouselSlides: [
      {
        src: "/images/section-04/cormora-roteiro-editar-duplicar.webp",
        alt: "Roteiro no Cormora",
      },
      {
        src: "/images/section-04/cormora-roteiro-em-orcamento-editar.webp",
        alt: "Orçamento no Cormora",
      },
    ],
  },
  footer: {
    headline: "Tudo pronto para o embarque?",
    lede: "Comece grátis e crie orçamentos mais bonitos, organizados e fáceis de apresentar.",
    cta: { label: "Comece grátis", href: CTA_APP_HREF },
    brandLogoSrc: "/svg/Icons/Logo/cormora-logo.svg",
    brandLogoAlt: "Cormora",
    about: [
      "O Cormora é um SaaS para agências de viagens e consultores de turismo criarem, editarem e apresentarem roteiros e orçamentos personalizados em propostas online, reunindo fotos, mapas e serviços organizados por dia em uma experiência mais clara, visual e encantadora para o cliente.",
    ],
    copyright: "2026 © Cormora. Todos os direitos reservados.",
    creditsLogo: {
      src: "/svg/Icons/Logo/cormora-matilha-estudio-15anos.svg",
      alt: "Matilha Estúdio — 15 anos",
      width: 173,
      height: 40,
    },
  },
} as const;

/** Reservado para secções GSAP tipo showcase quando voltares a usá‑lo na home. */
export const landingShowcaseItems: ScrollSwapItem[] = [
  {
    id: "showcase-1",
    title: "Primeiro tema",
    description: "Texto de apoio para o primeiro painel do showcase com scroll.",
    image: "/cormora-next.svg",
    alt: "Placeholder tema 1",
    badge: "Passo 01",
  },
  {
    id: "showcase-2",
    title: "Segundo tema",
    description: "Crossfade e leve movimento vertical ao trocar de passo.",
    image: "/cormora-vercel.svg",
    alt: "Placeholder tema 2",
    badge: "Passo 02",
  },
  {
    id: "showcase-3",
    title: "Terceiro tema",
    description: "Substitua por imagens reais em `public/images/experience/`.",
    image: "/cormora-next.svg",
    alt: "Placeholder tema 3",
    badge: "Passo 03",
  },
];
