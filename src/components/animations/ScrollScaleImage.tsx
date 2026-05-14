"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap-client";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type ScrollScaleImageProps = {
  src: string | StaticImageData;
  alt: string;
  /** Starting scale (e.g. 0.88) */
  fromScale?: number;
  /** End scale */
  toScale?: number;
  /** Border radius at start (px) */
  fromRadius?: number;
  /** Border radius at end (px) */
  toRadius?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function ScrollScaleImage({
  src,
  alt,
  fromScale = 0.88,
  toScale = 1,
  fromRadius = 28,
  toRadius = 8,
  className = "",
  sizes = "(max-width: 768px) 100vw, 48vw",
  priority = false,
}: ScrollScaleImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const el = wrapperRef.current;
      if (!el || reducedMotion) {
        if (el && reducedMotion) {
          gsap.set(el, { scale: toScale, borderRadius: toRadius });
        }
        return;
      }

      const tween = gsap.fromTo(
        el,
        { scale: fromScale, borderRadius: fromRadius },
        {
          scale: toScale,
          borderRadius: toRadius,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "center center",
            scrub: true,
          },
        },
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    {
      dependencies: [
        reducedMotion,
        fromScale,
        toScale,
        fromRadius,
        toRadius,
      ],
      scope: wrapperRef,
    },
  );

  return (
    <div
      ref={wrapperRef}
      className={`relative aspect-[4/3] w-full overflow-hidden will-change-transform ${className}`}
      style={{ transformOrigin: "center center" }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}
