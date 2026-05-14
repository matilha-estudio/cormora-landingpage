"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useMarkHeroRightVisualLoaded } from "@/components/providers/HeroImageReadyProvider";
import { LandingNav } from "@/components/nav/LandingNav";
import {
  HERO_CONTENT_SCROLL_ATTR,
  HERO_GAP_AFTER_LOGO_FLIGHT_S,
  HERO_LOGO_FLIGHT_DURATION_S,
} from "@/components/nav/constants";
import { HeroFloatingPlaceholders } from "@/components/sections/HeroFloatingPlaceholders";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { PrimaryCtaLink } from "@/components/ui/PrimaryCtaLink";
import { HERO_MOCKUP_BLEED_NEGATIVE_MARGIN_CSS } from "@/lib/hero-bleed";
import { CORMORA_BRAND_BG } from "@/lib/landing-sections";
import { gsap } from "@/lib/gsap-client";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export type HeroContent = {
  id: string;
  logoSrc: string;
  logoAlt: string;
  pinBackgroundSrc: string;
  rightVisualSrc: string;
  rightVisualAlt: string;
  headline: { line1: string; line2: string };
  subline: string;
  cta: { label: string; href: string };
};

type HeroSectionProps = {
  content: HeroContent;
};

/** Palavras com clip vertical — mesmo padrão de reveal usado em blocos tipo Joby («Seamless…»). */
function HeroSublineWordSpans({ text, keyPrefix }: { text: string; keyPrefix: string }) {
  const tokens = text.trim().split(/\s+/).filter(Boolean);
  return tokens.map((word, i) => (
    <span key={`${keyPrefix}-${i}-${word}`} className="me-[0.28em] inline-block max-w-full overflow-hidden align-bottom last:me-0">
      <span data-hero-subword className="inline-block will-change-transform">
        {word}
      </span>
    </span>
  ));
}

/**
 * Hero: fundo `cormora-pins-2.svg` com parallax; coluna esquerda (Raleway + CTA); direita visual (`rightVisualSrc`).
 * Visual à direita: `w-full h-auto` + proporção intrínseca (`object-contain`); a coluna acompanha a altura da imagem (grelha `items-start` em `lg+`, sem esticar com `object-cover`).
 * O mockup notifica `HeroImageReadyProvider` (`load` / `error` / já em cache) para a secção 01 só atribuir `src` à sua imagem depois.
 * Em `lg+`, grelha **50% / 50%** (`minmax(0,1fr)` × 2). Nav: gatilho `data-hero-content` na grelha. Vazamento para a secção 01 (`HERO_MOCKUP_BLEED_*`).
 * **Entrada ao carregar:** voo da logo **centro → nav** (`LandingNav`, portal + GSAP); a **tipografia** da hero começa após `HERO_LOGO_FLIGHT_DURATION_S + HERO_GAP_AFTER_LOGO_FLIGHT_S`
 * (estilo [Joby](https://www.jobyaviation.com/)): `h1` em duas linhas com máscara (`overflow-hidden` + `yPercent` GSAP); a sublinha inteira **`autoAlpha: 0`** até o mesmo instante que o `h1` (após o voo da logo), depois palavras com **`data-hero-subword`** (incl. **Cormora** com o mesmo markup que as outras); por fim **CTA** e **mockup** com fade suave.
 */
export function HeroSection({ content }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinBgRef = useRef<HTMLDivElement>(null);
  const heroLine1Ref = useRef<HTMLSpanElement>(null);
  const heroLine2Ref = useRef<HTMLSpanElement>(null);
  const heroSublineRef = useRef<HTMLParagraphElement>(null);
  const heroRightVisualRef = useRef<HTMLImageElement>(null);
  const markHeroRightVisualLoaded = useMarkHeroRightVisualLoaded();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = heroRightVisualRef.current;
    if (!el || !markHeroRightVisualLoaded) return;
    if (el.complete && el.naturalWidth > 0) {
      markHeroRightVisualLoaded();
    }
  }, [markHeroRightVisualLoaded, content.rightVisualSrc]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const pinBg = pinBgRef.current;
      if (!section || !pinBg) return;

      if (reducedMotion) {
        gsap.set(pinBg, { yPercent: 0 });
        return;
      }

      const tween = gsap.fromTo(
        pinBg,
        { yPercent: 6 },
        {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.85,
          },
        },
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { dependencies: [reducedMotion], scope: sectionRef },
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      const line1 = heroLine1Ref.current;
      const line2 = heroLine2Ref.current;
      const subRoot = heroSublineRef.current;
      if (!section || !line1 || !line2) return;

      const ctaWrap = section.querySelector<HTMLElement>("[data-hero-cta-wrap]");
      const mockWrap = section.querySelector<HTMLElement>("[data-hero-mockup-wrap]");

      const subWords = subRoot?.querySelectorAll<HTMLElement>("[data-hero-subword]");

      if (reducedMotion) {
        gsap.set([line1, line2], { yPercent: 0, clearProps: "transform" });
        if (subWords?.length) gsap.set(subWords, { yPercent: 0, clearProps: "transform" });
        if (subRoot) gsap.set(subRoot, { autoAlpha: 1, clearProps: "opacity,visibility" });
        if (ctaWrap) gsap.set(ctaWrap, { autoAlpha: 1, y: 0, clearProps: "transform" });
        if (mockWrap) gsap.set(mockWrap, { autoAlpha: 1, y: 0, clearProps: "transform" });
        return;
      }

      gsap.set([line1, line2], { yPercent: 108 });
      if (subWords?.length) gsap.set(subWords, { yPercent: 115 });
      if (subRoot && subWords?.length) gsap.set(subRoot, { autoAlpha: 0 });
      if (ctaWrap) gsap.set(ctaWrap, { autoAlpha: 0, y: 18 });
      if (mockWrap) gsap.set(mockWrap, { autoAlpha: 0, y: 18 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      const typographyStart = HERO_LOGO_FLIGHT_DURATION_S + HERO_GAP_AFTER_LOGO_FLIGHT_S;
      if (subRoot && subWords?.length) {
        tl.set(subRoot, { autoAlpha: 1 }, typographyStart);
      }
      tl.fromTo(line1, { yPercent: 108 }, { yPercent: 0, duration: 0.95 }, typographyStart).fromTo(
        line2,
        { yPercent: 108 },
        { yPercent: 0, duration: 0.95 },
        "-=0.64",
      );

      if (subWords?.length) {
        tl.fromTo(
          subWords,
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 0.52,
            stagger: 0.03,
            ease: "power2.out",
          },
          "-=0.42",
        );
      }

      const tailTargets = [ctaWrap, mockWrap].filter(Boolean) as HTMLElement[];
      if (tailTargets.length) {
        tl.to(
          tailTargets,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.48,
            stagger: 0.07,
            ease: "power2.out",
          },
          "-=0.22",
        );
      }

      return () => {
        tl.kill();
      };
    },
    { dependencies: [reducedMotion, content.subline], scope: sectionRef },
  );

  const subParts = content.subline.split("Cormora");

  return (
    <section
      ref={sectionRef}
      id={content.id}
      className="relative m-0 flex min-h-[120dvh] flex-col overflow-x-clip overflow-y-visible border-0 bg-[color:var(--cormora-brand-bg)]"
      style={{ ["--cormora-brand-bg" as never]: CORMORA_BRAND_BG }}
    >
      {/* Fundo decorativo + parallax */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden
      >
        <div
          ref={pinBgRef}
          className="absolute inset-0 h-[118%] w-full -top-[9%] will-change-transform"
        >
          <Image
            src={content.pinBackgroundSrc}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-[0.45]"
          />
        </div>
      </div>

      <LandingNav
        heroId={content.id}
        logoSrc={content.logoSrc}
        logoAlt={content.logoAlt}
      />

      <div className="relative z-[1] flex min-h-0 flex-1 flex-col pt-[calc(3.5rem+200px)] sm:pt-[calc(3.75rem+200px)]">
        <div
          className="relative z-[1] flex w-full min-h-0 flex-1 flex-col pb-4 md:pb-6"
          style={{
            marginBottom: HERO_MOCKUP_BLEED_NEGATIVE_MARGIN_CSS,
          }}
        >
          <SectionContainer
            {...{ [HERO_CONTENT_SCROLL_ATTR]: "" }}
            className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[1fr_auto] gap-10 sm:gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:grid-rows-1 md:items-start md:gap-10 xl:gap-12"
          >
            {/* Esquerda: tipografia + CTA — alinhado ao topo; 200px abaixo da faixa da nav (`pt` no pai) */}
            <div className="order-1 flex min-h-0 min-w-0 w-full flex-col items-center justify-start pt-0 text-center md:items-start md:text-left md:pt-0">
              <h1 className="text-balance text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl md:text-[2.75rem] md:leading-[1.08] xl:text-5xl">
                <span className="block overflow-hidden">
                  <span ref={heroLine1Ref} className="block will-change-transform">
                    {content.headline.line1}
                  </span>
                </span>
                <span className="mt-1 block overflow-hidden">
                  <span ref={heroLine2Ref} className="block font-bold will-change-transform">
                    {content.headline.line2}
                  </span>
                </span>
              </h1>
              <p
                ref={heroSublineRef}
                className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-white/90 sm:text-xl md:mx-0"
              >
                {subParts.length === 2 ? (
                  <>
                    <HeroSublineWordSpans text={subParts[0]} keyPrefix="s0" />
                    <span className="me-[0.28em] inline-block max-w-full overflow-hidden align-bottom last:me-0">
                      <span
                        data-hero-subword
                        className="inline-block font-semibold text-white will-change-transform"
                      >
                        Cormora
                      </span>
                    </span>
                    <HeroSublineWordSpans text={subParts[1]} keyPrefix="s1" />
                  </>
                ) : (
                  content.subline
                )}
              </p>
              <div
                data-hero-cta-wrap
                className="mt-12 flex w-full justify-center md:mt-14 md:justify-start"
              >
                <PrimaryCtaLink href={content.cta.href}>{content.cta.label}</PrimaryCtaLink>
              </div>
            </div>

            {/* Direita: imagem 100% da largura da coluna; altura = proporção intrínseca (coluna acompanha a imagem) */}
            <div
              data-hero-mockup-wrap
              className="order-2 flex min-h-0 min-w-0 w-full justify-center md:flex-col"
            >
              <div className="relative z-[2] flex w-full min-w-0 flex-col overflow-visible">
                {/* Só a imagem: overflow-hidden + cantos — flutuantes ficam no irmão para não serem cortados */}
                <div className="cormora-col-image-grow relative z-0 w-full overflow-hidden rounded-[12px] p-0 shadow-2xl shadow-black/25">
                  <img
                    ref={heroRightVisualRef}
                    src={content.rightVisualSrc}
                    alt={content.rightVisualAlt}
                    decoding="async"
                    fetchPriority="high"
                    onLoad={() => markHeroRightVisualLoaded?.()}
                    onError={() => markHeroRightVisualLoaded?.()}
                    className="pointer-events-none block h-auto w-full max-w-full select-none object-contain object-top"
                  />
                </div>
                <HeroFloatingPlaceholders />
              </div>
            </div>
          </SectionContainer>
        </div>
      </div>
    </section>
  );
}
