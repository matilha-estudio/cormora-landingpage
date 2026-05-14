"use client";

import NextImage from "next/image";
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";

import { LandingSnapCarousel } from "@/components/ui/LandingSnapCarousel";
import { PrimaryCtaLink } from "@/components/ui/PrimaryCtaLink";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { CORMORA_BRAND_BG, SECTION_BRAND_SURFACE_TEXT } from "@/lib/landing-sections";
import { gsap, ScrollTrigger } from "@/lib/gsap-client";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** Mapeamento scroll → fase (curva tipo transição de UI / reflow, não linear). */
const easeS2ScrollProgress = gsap.parseEase("power2.inOut");

/** Desktop — pilha + scrub só em `lg+` (1024px). */
const SECTION_2_STACK_MEDIA = "(min-width: 1024px)";

/** Altura de scroll da coluna direita (percurso do scrub — mais fases = percurso um pouco mais longo). */
const SECTION_2_STACK_SCROLL_MIN_VH = 300;

/** No meio do percurso, cada cartão usa um `progress` ligeiramente diferente (reflow em cascata, estilo masonry). */
const SECTION_2_MASONRY_STAGGER = [-0.07, 0, 0.07] as const;

/** Primeira slide da pilha (`cormora-conheca-mais-sobre-o-destino.webp`) — `rounded` também no `<img>` para o clip acompanhar `object-contain`. */
const SECTION_2_CONHECA_DESTINO_FILE = "cormora-conheca-mais-sobre-o-destino.webp";

function section2ConhecaDestinoRoundedClass(src: string) {
  return src.includes(SECTION_2_CONHECA_DESTINO_FILE) ? "rounded-[12px]" : "";
}

function section2LedeParts(text: string): ReactNode[] {
  const tokens = text.split(/(Cormora|experiência)/gi);
  return tokens.map((part, i) => {
    if (part.toLowerCase() === "cormora" || part.toLowerCase() === "experiência") {
      return <strong key={i}>{part}</strong>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export type Section2StackSlide = {
  src: string;
  alt: string;
};

export type Section2Content = {
  title: string;
  lede: string;
  cta: { label: string; href: string };
  /** SVG decorativo com parallax (fundo), como `pinBackgroundSrc` na hero. */
  patternBackgroundSrc: string;
  stackSlides: readonly Section2StackSlide[];
};

type Section2Props = {
  id: string;
  content: Section2Content;
};

/** Pose no palco % (âncora ao centro do cartão). */
type StackPose = {
  xPct: number;
  yPct: number;
  widthPct: number;
  scale: number;
  opacity: number;
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpPose(a: StackPose, b: StackPose, t: number): StackPose {
  return {
    xPct: lerp(a.xPct, b.xPct, t),
    yPct: lerp(a.yPct, b.yPct, t),
    widthPct: lerp(a.widthPct, b.widthPct, t),
    scale: lerp(a.scale, b.scale, t),
    opacity: lerp(a.opacity, b.opacity, t),
  };
}

/**
 * Várias fases-chave (grelha “masonry” simulada) — ao fazer scrub o layout **reflow** entre poses,
 * com lajes que crescem/encolhem e deslizam (referência de movimento: galerias masonry animadas, ex. Divi).
 */
const SECTION_2_MASONRY_PHASES: StackPose[][] = [
  [
    { xPct: 28, yPct: 72, widthPct: 44, scale: 0.94, opacity: 1 },
    { xPct: 72, yPct: 18, widthPct: 48, scale: 0.92, opacity: 1 },
    { xPct: 88, yPct: 48, widthPct: 30, scale: 0.88, opacity: 1 },
  ],
  [
    { xPct: 42, yPct: 44, widthPct: 62, scale: 0.98, opacity: 1 },
    { xPct: 78, yPct: 20, widthPct: 34, scale: 0.86, opacity: 1 },
    { xPct: 24, yPct: 78, widthPct: 38, scale: 0.84, opacity: 1 },
  ],
  [
    { xPct: 50, yPct: 50, widthPct: 88, scale: 1.03, opacity: 1 },
    { xPct: 86, yPct: 22, widthPct: 28, scale: 0.82, opacity: 1 },
    { xPct: 18, yPct: 80, widthPct: 32, scale: 0.82, opacity: 1 },
  ],
  [
    { xPct: 78, yPct: 28, widthPct: 34, scale: 0.85, opacity: 1 },
    { xPct: 48, yPct: 50, widthPct: 70, scale: 0.97, opacity: 1 },
    { xPct: 22, yPct: 76, widthPct: 36, scale: 0.87, opacity: 1 },
  ],
  [
    { xPct: 22, yPct: 18, widthPct: 30, scale: 0.8, opacity: 1 },
    { xPct: 50, yPct: 50, widthPct: 90, scale: 1, opacity: 1 },
    { xPct: 82, yPct: 78, widthPct: 36, scale: 0.9, opacity: 1 },
  ],
  [
    { xPct: 26, yPct: 68, widthPct: 38, scale: 0.86, opacity: 1 },
    { xPct: 82, yPct: 30, widthPct: 32, scale: 0.84, opacity: 1 },
    { xPct: 50, yPct: 50, widthPct: 74, scale: 0.98, opacity: 1 },
  ],
  [
    { xPct: 24, yPct: 38, widthPct: 36, scale: 0.88, opacity: 1 },
    { xPct: 86, yPct: 18, widthPct: 28, scale: 0.82, opacity: 1 },
    { xPct: 50, yPct: 52, widthPct: 88, scale: 1.03, opacity: 1 },
  ],
];

function poseMasonryAtProgress(progress: number, imgIndex: number): StackPose {
  const phases = SECTION_2_MASONRY_PHASES;
  const max = phases.length - 1;
  const g = progress * max;
  const i0 = Math.min(Math.floor(g), max);
  const i1 = Math.min(i0 + 1, max);
  const localT = g - i0;
  return lerpPose(phases[i0][imgIndex], phases[i1][imgIndex], localT);
}

function applyStackFocus(layers: HTMLElement[], progress: number) {
  const n = layers.length;
  if (n === 0) return;
  const t = progress * (n - 1);
  layers.forEach((el, i) => {
    const dist = Math.abs(t - i);
    const focus = Math.max(0, 1 - dist * 1.35);
    const scale = 0.86 + focus * 0.14;
    const opacity = 0.28 + focus * 0.72;
    const zIndex = 10 + Math.round(focus * 20);
    gsap.set(el, {
      scale,
      opacity,
      zIndex,
      transformOrigin: "50% 50%",
      force3D: true,
    });
  });
}

function applyStackSpatialLayout(layers: HTMLElement[], progress: number) {
  const n = layers.length;
  if (n === 0) return;
  const rawP = Math.min(1, Math.max(0, progress));
  const easedP = easeS2ScrollProgress(rawP);
  const staggerEnvelope = Math.sin(Math.PI * rawP);
  if (n === 3) {
    layers.forEach((el, i) => {
      const off =
        SECTION_2_MASONRY_STAGGER[Math.min(i, SECTION_2_MASONRY_STAGGER.length - 1)]! *
        staggerEnvelope;
      const tileP = Math.min(1, Math.max(0, easedP + off));
      const p = poseMasonryAtProgress(tileP, i);
      const z = Math.round(8 + p.widthPct * p.scale * 0.45);
      gsap.set(el, {
        left: `${p.xPct}%`,
        top: `${p.yPct}%`,
        width: `${p.widthPct}%`,
        xPercent: -50,
        yPercent: -50,
        scale: p.scale,
        opacity: p.opacity,
        zIndex: z,
        transformOrigin: "50% 50%",
        force3D: true,
      });
    });
    return;
  }
  layers.forEach((el) => {
    gsap.set(el, {
      left: "50%",
      top: "50%",
      width: "100%",
      xPercent: -50,
      yPercent: -50,
      transformOrigin: "50% 50%",
      force3D: true,
    });
  });
  applyStackFocus(layers, easedP);
}

/**
 * Secção 2: fundo **`CORMORA_BRAND_BG`** + **`patternBackgroundSrc`** (SVG) com **parallax** (`yPercent` 6 → −8, `scrub: 0.85`).
 * **`lg+` (1024px+):** coluna direita com pilha de imagens e reflow tipo masonry ligado ao scroll (`scrub: 1.55`).
 * **Abaixo de `lg`:** `LandingSnapCarousel` (swipe + arrastar com rato quando aplicável).
 * Com `prefers-reduced-motion: reduce`, em desktop mostra-se só a primeira imagem.
 */
export function Section2({ id, content }: Section2Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinBgRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  const slides = content.stackSlides;
  const first = slides[0];
  const slideSrcKey = useMemo(
    () => content.stackSlides.map((s) => s.src).join("\0"),
    [content.stackSlides],
  );

  const [stackImagesReady, setStackImagesReady] = useState(false);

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
    { dependencies: [reducedMotion, content.patternBackgroundSrc], scope: sectionRef },
  );

  useEffect(() => {
    setStackImagesReady(false);
    const list = content.stackSlides;
    const n = list.length;
    if (n === 0) {
      setStackImagesReady(true);
      return;
    }
    let cancelled = false;
    const done = new Set<string>();

    const tryFinish = () => {
      if (!cancelled && done.size >= n) setStackImagesReady(true);
    };

    const finish = (src: string) => {
      if (done.has(src)) return;
      done.add(src);
      tryFinish();
    };

    for (const slide of list) {
      const im = new Image();
      im.onload = () => finish(slide.src);
      im.onerror = () => finish(slide.src);
      im.src = slide.src;
      if (im.complete) finish(slide.src);
    }

    return () => {
      cancelled = true;
    };
  }, [slideSrcKey, content.stackSlides]);

  useGSAP(
    () => {
      if (reducedMotion || slides.length === 0 || !stackImagesReady) return;

      const track = scrollTrackRef.current;
      if (!track) return;

      const mm = gsap.matchMedia();

      mm.add(SECTION_2_STACK_MEDIA, () => {
        const layers = layerRefs.current.filter(Boolean) as HTMLElement[];
        if (layers.length === 0) return;

        applyStackSpatialLayout(layers, 0);

        const st = ScrollTrigger.create({
          trigger: track,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            applyStackSpatialLayout(layers, self.progress);
          },
        });

        queueMicrotask(() => {
          ScrollTrigger.refresh();
        });

        return () => {
          st.kill();
          layers.forEach((el) => {
            gsap.set(el, {
              clearProps:
                "left,top,width,height,opacity,zIndex,scale,xPercent,yPercent,transform,transformOrigin",
            });
          });
        };
      });

      return () => {
        mm.revert();
      };
    },
    { dependencies: [reducedMotion, slides.length, stackImagesReady], scope: sectionRef },
  );

  const n = slides.length;

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label="Secção 2"
      aria-busy={!stackImagesReady}
      className="cormora-s2 relative m-0 flex min-h-[80dvh] flex-col border-0 scroll-mt-24 lg:min-h-0"
      style={{ backgroundColor: CORMORA_BRAND_BG }}
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <div
          ref={pinBgRef}
          className="absolute inset-0 flex h-[118%] w-full -top-[9%] items-center justify-center will-change-transform"
        >
          <div className="relative mx-auto h-full w-full max-w-[min(100%,72rem)] origin-center scale-[3]">
            <NextImage
              src={content.patternBackgroundSrc}
              alt=""
              fill
              sizes="100vw"
              className="object-contain object-center opacity-[0.45]"
            />
          </div>
        </div>
      </div>
      <div className="relative z-10 flex flex-1 flex-col justify-center py-8 sm:py-10 lg:min-h-0 lg:py-12">
        <SectionContainer className="grid min-h-0 flex-1 grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-[minmax(0,30%)_minmax(0,1fr)] lg:items-start lg:gap-10 xl:gap-12">
          <div className="order-1 flex min-h-0 min-w-0 w-full flex-col items-center justify-center text-center lg:sticky lg:top-28 lg:max-h-[min(85dvh,900px)] lg:items-start lg:self-start lg:text-left">
            <h2 className="cormora-section-title-strict m-0 max-w-[min(100%,36rem)] lg:max-w-none" style={{ color: SECTION_BRAND_SURFACE_TEXT }}>
              {content.title}
            </h2>
            <p className="cormora-section-lede mt-6 m-0 max-w-[min(100%,36rem)] text-pretty lg:max-w-none" style={{ color: SECTION_BRAND_SURFACE_TEXT }}>
              {section2LedeParts(content.lede)}
            </p>
            <div className="mt-8 flex justify-center lg:mt-10 lg:justify-start">
              <PrimaryCtaLink href={content.cta.href}>{content.cta.label}</PrimaryCtaLink>
            </div>
          </div>

          {n > 0 ? (
            <div className="order-2 lg:hidden">
              {!stackImagesReady ? (
                <p
                  className="flex min-h-[40vh] items-center justify-center text-center text-sm text-white/70"
                  aria-live="polite"
                >
                  A carregar imagens…
                </p>
              ) : (
                <LandingSnapCarousel
                  ariaLabel="Imagens da secção"
                  slideLabels={slides.map((s) => s.alt)}
                  reducedMotion={reducedMotion}
                  autoplayMs={0}
                  infinite={n > 1}
                  pointerDrag={!reducedMotion}
                  userScrollPauseMs={2000}
                  viewportClassName="px-4 py-2 sm:px-6 sm:py-3"
                  slides={slides.map((slide) => (
                    <div
                      key={slide.src}
                      className="flex min-h-[min(48dvh,420px)] w-full items-center justify-center"
                    >
                      <div className="cormora-col-image-grow relative w-[min(100%,28rem)] max-w-full overflow-hidden rounded-[12px] sm:w-[min(100%,32rem)]">
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          loading="eager"
                          decoding="async"
                          className={`pointer-events-none block h-auto w-full max-w-full select-none object-contain object-top ${section2ConhecaDestinoRoundedClass(slide.src)}`}
                        />
                      </div>
                    </div>
                  ))}
                />
              )}
            </div>
          ) : null}

          {reducedMotion && first ? (
            <div className="order-2 hidden min-h-0 w-full min-w-0 flex-col justify-center lg:flex lg:h-[calc(100dvh-7rem)] lg:justify-center">
              {!stackImagesReady ? (
                <p
                  className="flex min-h-[40vh] items-center justify-center text-center text-sm text-white/70"
                  aria-live="polite"
                >
                  A carregar imagens…
                </p>
              ) : (
                <div className="cormora-col-image-grow relative w-full overflow-hidden rounded-[12px]">
                  <img
                    src={first.src}
                    alt={first.alt}
                    loading="eager"
                    decoding="async"
                    className={`pointer-events-none block h-auto w-full max-w-full select-none object-contain object-top ${section2ConhecaDestinoRoundedClass(first.src)}`}
                  />
                </div>
              )}
            </div>
          ) : (
            <div
              ref={scrollTrackRef}
              className="order-2 hidden min-h-0 w-full min-w-0 lg:block lg:min-h-[72dvh]"
              style={
                stackImagesReady
                  ? { minHeight: `${SECTION_2_STACK_SCROLL_MIN_VH}vh` }
                  : { minHeight: "72dvh" }
              }
            >
              <div className="sticky top-28 flex h-[calc(100dvh-7rem)] w-full items-center justify-center px-1 py-4 sm:px-2">
                <div className="relative aspect-[4/5] w-full min-w-0 max-w-full min-h-[min(52dvh,420px)] overflow-visible">
                  {!stackImagesReady ? (
                    <p
                      className="absolute inset-0 z-30 flex items-center justify-center text-center text-sm text-white/70"
                      aria-live="polite"
                    >
                      A carregar imagens…
                    </p>
                  ) : null}
                  {slides.map((slide, i) => (
                    <div
                      key={slide.src}
                      ref={(el) => {
                        layerRefs.current[i] = el;
                      }}
                      className="cormora-s2-stack-layer pointer-events-auto absolute left-0 top-0 will-change-transform"
                    >
                      <div className="cormora-col-image-grow aspect-[4/5] w-full max-h-[min(70dvh,580px)] overflow-hidden rounded-[12px]">
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          loading="eager"
                          decoding="async"
                          className={`pointer-events-none block h-full w-full select-none object-contain object-center ${section2ConhecaDestinoRoundedClass(slide.src)}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </SectionContainer>
      </div>
    </section>
  );
}
