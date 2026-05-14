"use client";

import { useMemo } from "react";

import { AnimatedText } from "@/components/animations/AnimatedText";
import { LandingSnapCarousel } from "@/components/ui/LandingSnapCarousel";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SECTION_01_BG, SECTION_TEXT_COLOR } from "@/lib/landing-sections";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { Section2StackSlide } from "@/components/sections/Section2";

const DEFAULT_AUTOPLAY_MS = 2600;

/** Mesmo contrato que `Section2StackSlide` — carrossel mobile da Secção 2. */
export type Section4CarouselSlide = Section2StackSlide;

export type Section4Content = {
  title: string;
  body: string;
  carouselSlides: readonly Section4CarouselSlide[];
  /** Intervalo do autoplay em ms (omitido → `DEFAULT_AUTOPLAY_MS`). */
  autoplayIntervalMs?: number;
};

type Section4Props = {
  id: string;
  content: Section4Content;
};

/**
 * Secção 4: texto + carrossel (roteiro / orçamento).
 * Slides do carrossel: **mesmo markup** que o carrossel mobile da Secção 2 (`cormora-col-image-grow`, `rounded-[12px]`, `<img>`).
 */
export function Section4({ id, content }: Section4Props) {
  const reducedMotion = usePrefersReducedMotion();
  const slides = content.carouselSlides;
  const n = slides.length;
  const autoplayMs = content.autoplayIntervalMs ?? DEFAULT_AUTOPLAY_MS;

  const copyScrollTrigger = useMemo(
    () =>
      ({
        trigger: `#${id}-copy`,
        start: "top 82%",
        once: true,
      }) as const,
    [id],
  );

  const carouselMain =
    n > 0 ? (
      <div
        className="min-w-0 max-lg:relative max-lg:left-1/2 max-lg:z-0 max-lg:w-screen max-lg:-translate-x-1/2 lg:relative lg:left-0 lg:w-full lg:translate-x-0"
      >
        <LandingSnapCarousel
          ariaLabel="Roteiro e orçamento no Cormora"
          slideLabels={slides.map((s) => s.alt)}
          reducedMotion={reducedMotion}
          autoplayMs={n <= 1 || reducedMotion ? 0 : autoplayMs}
          infinite
          pointerDrag
          userScrollPauseMs={2000}
          viewportClassName="px-4 py-2 sm:px-8 sm:py-3 md:px-10"
          slides={slides.map((slide) => (
            <div
              key={slide.src}
              className="flex min-h-0 w-full items-center justify-center"
            >
              <div className="cormora-col-image-grow relative w-[min(100%,28rem)] max-w-full overflow-hidden rounded-[12px] sm:w-[min(100%,32rem)]">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading="eager"
                  decoding="async"
                  className="pointer-events-none block h-auto w-full max-w-full select-none object-contain object-top"
                />
              </div>
            </div>
          ))}
        />
      </div>
    ) : null;

  const copyBlock = (
    <div
      id={`${id}-copy`}
      className="flex min-w-0 flex-col items-center justify-center text-center lg:sticky lg:col-start-2 lg:row-start-1 lg:top-28 lg:items-start lg:self-start lg:text-left"
      style={{ color: SECTION_TEXT_COLOR }}
    >
      <AnimatedText
        as="h2"
        className="cormora-section-title-strict m-0 max-w-[min(100%,36rem)] lg:max-w-none"
        split="lines"
        scrollTrigger={copyScrollTrigger}
      >
        {content.title}
      </AnimatedText>
      <AnimatedText
        as="p"
        className="cormora-section-lede mt-6 m-0 max-w-[min(100%,36rem)] text-pretty lg:max-w-none"
        split="lines"
        scrollTrigger={copyScrollTrigger}
      >
        {content.body}
      </AnimatedText>
    </div>
  );

  return (
    <section
      id={id}
      aria-label="Secção 4"
      className="relative m-0 flex min-h-0 flex-col overflow-x-hidden border-0 scroll-mt-24"
      style={{ backgroundColor: SECTION_01_BG }}
    >
      <div className="relative flex min-h-0 flex-col pt-0 pb-6 sm:pb-8 md:pb-10">
        <SectionContainer className="flex min-h-0 flex-col gap-12 sm:gap-14 lg:grid lg:grid-cols-[minmax(0,70%)_minmax(0,30%)] lg:items-start lg:gap-x-10 lg:gap-y-8 xl:gap-12">
          {copyBlock}
          <div className="flex min-w-0 flex-col gap-10 sm:gap-12 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:gap-14">
            {carouselMain}
          </div>
        </SectionContainer>
      </div>
    </section>
  );
}
