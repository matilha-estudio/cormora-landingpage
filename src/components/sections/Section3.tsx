"use client";

import { LandingSnapCarousel } from "@/components/ui/LandingSnapCarousel";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SECTION_01_BG, SECTION_TEXT_COLOR } from "@/lib/landing-sections";

export type Section3Image = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Section3Content = {
  title: string;
  body: string;
  /** Screenshots em `public/images/section-03/` (omitir = só texto). */
  images?: readonly Section3Image[];
  /** ms com só a 1.ª imagem visível antes da transição animada (defeito 3500). */
  firstImageHoldMs?: number;
};

type Section3Props = {
  id: string;
  content: Section3Content;
};

const DEFAULT_HOLD_MS = 3500;

/**
 * Secção 3: título + corpo no bloco estreito; **carrossel** à largura do `SectionContainer`
 * (fora do `max-w-5xl`) para imagens poderem usar até **`min(90vw, 100%)`** da área útil.
 */
export function Section3({ id, content }: Section3Props) {
  const images = content.images ?? [];
  const reducedMotion = usePrefersReducedMotion();
  const holdMs = content.firstImageHoldMs ?? DEFAULT_HOLD_MS;
  const n = images.length;

  const imageCarousel =
    n > 0 ? (
      <div className="w-full min-w-0 max-w-full">
        <LandingSnapCarousel
          ariaLabel="Exemplos de página de roteiro e orçamento"
          slideLabels={images.map((img) => img.alt)}
          reducedMotion={reducedMotion}
          autoplayMs={n <= 1 || reducedMotion ? 0 : holdMs}
          infinite={n > 1}
          pointerDrag={!reducedMotion}
          userScrollPauseMs={2000}
          viewportClassName="px-0"
          slideShellClassName="px-0"
          pauseAutoplayOnHover
          slides={images.map((img) => (
            <div
              key={img.src}
              className="flex w-full min-h-0 items-start justify-center py-2 sm:py-3"
            >
              <figure className="m-0 w-full max-w-full">
                <div
                  role="img"
                  aria-label={img.alt}
                  className="mx-auto w-[min(90vw,100%)] max-w-full overflow-hidden rounded-[12px] bg-cover bg-top bg-no-repeat"
                  style={{
                    aspectRatio: `${img.width} / ${img.height}`,
                    backgroundImage: `url(${img.src})`,
                  }}
                />
              </figure>
            </div>
          ))}
        />
      </div>
    ) : null;

  return (
    <section
      id={id}
      aria-label="Secção 3"
      className="relative m-0 border-0 scroll-mt-24"
      style={{ backgroundColor: SECTION_01_BG }}
    >
      <div className="relative py-14 sm:py-16 md:py-20">
        <SectionContainer className="flex flex-col gap-10 sm:gap-12 md:gap-14">
          <div className="mx-auto w-full max-w-5xl text-center sm:max-w-6xl">
            <div className="mx-auto flex max-w-3xl flex-col gap-8 md:max-w-4xl">
              <h2 className="cormora-section-title-strict m-0" style={{ color: SECTION_TEXT_COLOR }}>
                {content.title}
              </h2>
              <p className="cormora-section-lede m-0 text-pretty" style={{ color: SECTION_TEXT_COLOR }}>
                {content.body}
              </p>
            </div>
          </div>

          {imageCarousel}
        </SectionContainer>
      </div>
    </section>
  );
}
