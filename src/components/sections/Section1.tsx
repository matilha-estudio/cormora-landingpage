"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";

import { PrimaryCtaLink } from "@/components/ui/PrimaryCtaLink";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { useHeroRightVisualLoaded } from "@/components/providers/HeroImageReadyProvider";
import {
  SECTION_1_RIGHT_COLUMN_NEGATIVE_MARGIN_PX,
  section1ImageOverlapHeroMarginTopCss,
} from "@/lib/hero-bleed";
import { SECTION_01_BG, SECTION_TEXT_COLOR } from "@/lib/landing-sections";
import { gsap, ScrollTrigger } from "@/lib/gsap-client";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** `md` (768px+) — parallax imagem + tween CTA ao scroll; mobile só reveal palavras + entrada da imagem. */
const SECTION_1_ANIM_MEDIA = "(min-width: 768px)";

/** Entrada da imagem: ponto de scroll mais “fundo” + delay no tween (só depois de um pouco de scroll). */
const SECTION_1_IMAGE_ENTRANCE_START = "top 72%";
const SECTION_1_IMAGE_ENTRANCE_DELAY_S = 0.18;

/** Palavras com clip vertical — mesmo padrão da subline da hero / blocos tipo Joby («Seamless…»). */
function Section1HeadlineWords({ text }: { text: string }) {
  const tokens = text.trim().split(/\s+/).filter(Boolean);
  return tokens.map((word, i) => (
    <span
      key={`${i}-${word}`}
      className="me-[0.28em] inline-block max-w-full overflow-hidden align-bottom last:me-0"
    >
      <span data-s01-word className="inline-block will-change-transform">
        {word}
      </span>
    </span>
  ));
}

export type Section1Content = {
  headline: string;
  cta: { label: string; href: string };
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
};

type Section1Props = {
  id: string;
  content: Section1Content;
};

/**
 * Secção 1: overlap imagem→hero só em `md+`; em mobile copy+CTA primeiro, sem `marginTop` negativo.
 * **Título:** reveal palavra a palavra ao entrar no viewport.
 * **Imagem — entrada:** fade/slide (once); `ScrollTrigger.refresh` no `load`.
 * **`md+`:** parallax na imagem; tween do CTA ao scroll. Com `prefers-reduced-motion: reduce` não há GSAP.
 */
export function Section1({ id, content }: Section1Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const copyColumnRef = useRef<HTMLDivElement>(null);
  const headlineWordsRef = useRef<HTMLHeadingElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const imageEntranceRef = useRef<HTMLDivElement>(null);
  const imageParallaxRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const heroRightVisualLoaded = useHeroRightVisualLoaded();

  useEffect(() => {
    if (!heroRightVisualLoaded) return;
    queueMicrotask(() => ScrollTrigger.refresh());
  }, [heroRightVisualLoaded]);

  useGSAP(
    () => {
      if (reducedMotion) return;

      const headlineRoot = headlineWordsRef.current;
      if (!headlineRoot) return;

      const words = headlineRoot.querySelectorAll<HTMLElement>("[data-s01-word]");
      if (!words.length) return;

      gsap.set(words, { yPercent: 115 });

      const st = ScrollTrigger.create({
        trigger: headlineRoot,
        start: "top 88%",
        once: true,
        onEnter: () => {
          gsap.to(words, {
            yPercent: 0,
            duration: 0.58,
            stagger: 0.036,
            ease: "power2.out",
          });
        },
      });

      return () => {
        st.kill();
      };
    },
    { dependencies: [reducedMotion, content.headline], scope: sectionRef },
  );

  /** Mesmos valores que `[data-hero-mockup-wrap]` em `HeroSection` (fade + deslocamento vertical). */
  useGSAP(
    () => {
      const wrap = imageEntranceRef.current;
      if (!wrap) return;

      if (reducedMotion) {
        gsap.set(wrap, { autoAlpha: 1, y: 0, clearProps: "opacity,visibility,transform" });
        return;
      }

      gsap.set(wrap, { autoAlpha: 0, y: 18 });

      const st = ScrollTrigger.create({
        trigger: wrap,
        start: SECTION_1_IMAGE_ENTRANCE_START,
        once: true,
        onEnter: () => {
          gsap.to(wrap, {
            autoAlpha: 1,
            y: 0,
            duration: 0.48,
            delay: SECTION_1_IMAGE_ENTRANCE_DELAY_S,
            ease: "power2.out",
          });
        },
      });

      return () => {
        st.kill();
      };
    },
    { dependencies: [reducedMotion, content.imageSrc], scope: sectionRef },
  );

  useGSAP(
    () => {
      if (reducedMotion) return;

      const section = sectionRef.current;
      const copyColumn = copyColumnRef.current;
      const ctaWrap = ctaWrapRef.current;
      const imageParallax = imageParallaxRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(SECTION_1_ANIM_MEDIA, () => {
        const ctx: {
          tl?: gsap.core.Timeline;
          parallax?: gsap.core.Tween;
        } = {};

        queueMicrotask(() => {
          ScrollTrigger.refresh();
        });

        if (ctaWrap) {
          ctx.tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          });
          ctx.tl.fromTo(
            ctaWrap,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power2.out",
              immediateRender: false,
            },
          );
        }

        if (imageParallax) {
          ctx.parallax = gsap.fromTo(
            imageParallax,
            { yPercent: 4 },
            {
              yPercent: -4,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.75,
              },
            },
          );
        }

        return () => {
          ctx.tl?.scrollTrigger?.kill();
          ctx.tl?.kill();
          ctx.parallax?.scrollTrigger?.kill();
          ctx.parallax?.kill();
        };
      });

      return () => {
        mm.revert();
      };
    },
    { dependencies: [reducedMotion], scope: sectionRef },
  );

  useGSAP(
    () => {
      if (!reducedMotion) return;
      const headlineRoot = headlineWordsRef.current;
      if (!headlineRoot) return;
      const words = headlineRoot.querySelectorAll<HTMLElement>("[data-s01-word]");
      gsap.set(words, { yPercent: 0, clearProps: "transform" });
    },
    { dependencies: [reducedMotion, content.headline], scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id={id} aria-label="Secção 1" className="relative m-0 border-0 scroll-mt-24">
      <div
        className="cormora-s01-below-hero-spacer pointer-events-none shrink-0"
        style={{ backgroundColor: SECTION_01_BG }}
        aria-hidden
      />
      <div className="relative overflow-visible" style={{ backgroundColor: SECTION_01_BG }}>
        <SectionContainer className="overflow-visible pb-20 pt-8 sm:pb-16 sm:pt-10 md:pb-24 md:pt-8">
          <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-stretch md:gap-10 xl:gap-12">
            {/* Mobile: copy primeiro; md+: imagem à esquerda com overlap controlado por variável. */}
            <div className="order-2 flex min-h-0 w-full min-w-0 justify-center md:order-1 md:h-full md:min-h-0 md:justify-start">
              <div
                className="@container/s01 relative z-[3] h-full min-h-0 w-full overflow-visible md:flex md:min-h-0 md:flex-col"
                style={{
                  ["--s01-img-overlap" as never]: section1ImageOverlapHeroMarginTopCss(
                    content.imageWidth,
                    content.imageHeight,
                  ),
                }}
              >
                <div className="sticky top-24 w-full min-w-0 max-w-full overflow-visible max-md:mt-0 md:top-14 md:[margin-top:calc(var(--s01-img-overlap)+1rem)] lg:[margin-top:calc(var(--s01-img-overlap)+3.5rem)]">
                  <div ref={imageEntranceRef} className="w-full min-w-0 will-change-transform">
                    <div ref={imageParallaxRef} className="relative w-full will-change-transform">
                      <div className="cormora-col-image-grow relative w-full overflow-hidden rounded-[12px] p-0 shadow-xl shadow-black/10">
                        {heroRightVisualLoaded ? (
                          <img
                            src={content.imageSrc}
                            alt={content.imageAlt}
                            width={content.imageWidth}
                            height={content.imageHeight}
                            decoding="async"
                            loading="lazy"
                            fetchPriority="low"
                            onLoad={() => {
                              queueMicrotask(() => ScrollTrigger.refresh());
                            }}
                            className="block h-auto w-full select-none object-contain"
                          />
                        ) : (
                          <div
                            className="block w-full bg-black/[0.06]"
                            style={{
                              aspectRatio: `${content.imageWidth} / ${content.imageHeight}`,
                            }}
                            aria-hidden
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direita em md+; em mobile aparece primeiro (ordem). */}
            <div
              className="order-1 flex min-h-0 w-full min-w-0 flex-col items-center text-center max-md:min-h-0 md:order-2 md:h-full md:min-h-[min(160dvh,2800px)] md:items-stretch md:text-left"
              style={{
                ["--s01-right-neg" as never]: `${SECTION_1_RIGHT_COLUMN_NEGATIVE_MARGIN_PX}px`,
              }}
            >
              <div
                ref={copyColumnRef}
                className="mt-0 flex w-full max-w-[min(100%,36rem)] min-w-0 flex-col gap-12 sm:gap-14 md:max-w-none md:sticky md:top-14 md:mt-[calc(-1*var(--s01-right-neg))]"
              >
                <h2
                  ref={headlineWordsRef}
                  className="cormora-section-title-strict m-0 max-w-full shrink-0 text-pretty"
                  style={{ color: SECTION_TEXT_COLOR }}
                >
                  <Section1HeadlineWords text={content.headline} />
                </h2>
                <div ref={ctaWrapRef} className="mb-14 flex shrink-0 justify-center md:justify-start">
                  <PrimaryCtaLink href={content.cta.href}>{content.cta.label}</PrimaryCtaLink>
                </div>
              </div>
            </div>
          </div>
        </SectionContainer>
      </div>
    </section>
  );
}
