"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap-client";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type ParallaxCurvedSectionProps = {
  backSrc: string | StaticImageData;
  frontSrc: string | StaticImageData;
  backAlt: string;
  frontAlt: string;
  className?: string;
  curveClassName?: string;
  sizes?: string;
};

/**
 * Duas camadas com parallax vertical dentro de um recorte com bordas curvas.
 */
export function ParallaxCurvedSection({
  backSrc,
  frontSrc,
  backAlt,
  frontAlt,
  className = "",
  curveClassName = "rounded-t-[48px]",
  sizes = "100vw",
}: ParallaxCurvedSectionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;
      const back = backRef.current;
      const front = frontRef.current;
      if (!root || !back || !front) return;

      if (reducedMotion) {
        gsap.set([back, front], { yPercent: 0 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      tl.fromTo(back, { yPercent: -8 }, { yPercent: 8, ease: "none" }, 0).fromTo(
        front,
        { yPercent: 6 },
        { yPercent: -6, ease: "none" },
        0,
      );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { dependencies: [reducedMotion], scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className={`relative min-h-[70vh] w-full overflow-hidden ${curveClassName} ${className}`}
    >
      <div ref={backRef} className="absolute inset-0 will-change-transform">
        <Image
          src={backSrc}
          alt={backAlt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>
      <div
        ref={frontRef}
        className="absolute inset-0 will-change-transform md:left-[15%] md:right-[15%] md:top-[18%]"
      >
        <div className="relative h-full min-h-[40vh] overflow-hidden rounded-2xl shadow-2xl">
          <Image
            src={frontSrc}
            alt={frontAlt}
            fill
            sizes={sizes}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
