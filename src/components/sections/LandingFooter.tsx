"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { PrimaryCtaLink } from "@/components/ui/PrimaryCtaLink";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { cormoraJsonLd } from "@/content/cormora-json-ld";
import { CORMORA_BRAND_BG } from "@/lib/landing-sections";
import { gsap } from "@/lib/gsap-client";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const PINS_SRC = "/svg/cormora-pins-2.svg";

const FOOTER_BRAND_LAVENDER = "#CFB8FC";
const FOOTER_MUTED_TEXT = "#D2BDFC";
const FOOTER_CORMORA_LOGO_W = 121;
const FOOTER_CORMORA_LOGO_H = 24;

export type LandingFooterContent = {
  headline: string;
  lede: string;
  cta: { label: string; href: string };
  brandLogoSrc: string;
  brandLogoAlt: string;
  about: readonly string[];
  copyright: string;
  creditsLogo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

type LandingFooterProps = {
  content: LandingFooterContent;
};

/** Rodapé: fundo `#361F63` + `cormora-pins-2.svg` invertido com parallax (GSAP); bloco superior (título + texto + CTA) numa coluna centrada. */
export function LandingFooter({ content }: LandingFooterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinBgRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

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

  return (
    <footer
      ref={sectionRef}
      className="relative w-full overflow-x-clip overflow-y-visible px-6 py-16 text-white sm:px-8 md:px-10 md:py-20"
      style={{ ["--cormora-brand-bg" as never]: CORMORA_BRAND_BG }}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[color:var(--cormora-brand-bg)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <div
          ref={pinBgRef}
          className="absolute inset-0 -top-[9%] h-[118%] w-full will-change-transform"
        >
          <Image
            src={PINS_SRC}
            alt=""
            fill
            sizes="100vw"
            className="-scale-x-100 object-cover object-center opacity-[0.45]"
          />
        </div>
      </div>

      <div className="relative z-[1] w-full">
        <SectionContainer className="w-full">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center sm:gap-8 md:gap-8 xl:gap-10">
            <h2 className="cormora-landing-display-title m-0 max-w-4xl text-balance text-white">
              {content.headline}
            </h2>
            <p className="m-0 max-w-2xl text-pretty text-base leading-relaxed text-white sm:text-lg md:max-w-3xl">
              {content.lede}
            </p>
            <div className="inline-flex origin-center scale-[0.88] sm:scale-95">
              <PrimaryCtaLink href={content.cta.href}>{content.cta.label}</PrimaryCtaLink>
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-7xl border-t border-white/15 pt-10 sm:mt-20 sm:pt-12 md:mt-24 md:pt-16">
            <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-stretch md:gap-16">
              <div className="flex min-w-0 flex-col items-center gap-6 text-center md:items-start md:gap-6 md:text-left">
                <span
                  className="block shrink-0 self-center md:self-start"
                  style={{
                    width: FOOTER_CORMORA_LOGO_W,
                    height: FOOTER_CORMORA_LOGO_H,
                    backgroundColor: FOOTER_BRAND_LAVENDER,
                    WebkitMaskImage: `url(${content.brandLogoSrc})`,
                    maskImage: `url(${content.brandLogoSrc})`,
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "left center",
                    maskPosition: "left center",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                  }}
                  role="img"
                  aria-label={content.brandLogoAlt}
                />
                <div
                  className="cormora-landing-body space-y-[16px]"
                  style={{ color: FOOTER_MUTED_TEXT }}
                >
                  {content.about.map((paragraph, i) => (
                    <p key={i} className="m-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex min-h-0 min-w-0 flex-col items-center gap-8 text-center md:h-full md:items-end md:justify-between md:gap-6 md:text-right">
                <p
                  className="cormora-landing-body m-0 max-w-md md:max-w-none"
                  style={{ color: FOOTER_MUTED_TEXT }}
                >
                  {content.copyright}
                </p>
                <img
                  src={content.creditsLogo.src}
                  alt={content.creditsLogo.alt}
                  width={content.creditsLogo.width}
                  height={content.creditsLogo.height}
                  decoding="async"
                  className="block shrink-0"
                />
              </div>
            </div>
          </div>
        </SectionContainer>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(cormoraJsonLd),
        }}
      />
    </footer>
  );
}
