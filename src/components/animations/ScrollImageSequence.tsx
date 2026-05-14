"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap-client";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export type ScrollImageSequenceSideContent = {
  title?: string;
  body?: string;
};

type ScrollImageSequenceProps = {
  src: string | StaticImageData;
  alt: string;
  /** Tall scroll distance for scrub (Tailwind min-height). */
  scrollHeightClass?: string;
  left?: ScrollImageSequenceSideContent;
  right?: ScrollImageSequenceSideContent;
  sizes?: string;
};

/**
 * Sticky scene: central visual scales (scrub) while `--sequence-progress` on the root drives side copy visibility.
 */
export function ScrollImageSequence({
  src,
  alt,
  scrollHeightClass = "min-h-[220vh]",
  left,
  right,
  sizes = "(max-width: 768px) 100vw, 56vw",
}: ScrollImageSequenceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;
      const visual = visualRef.current;
      if (!root || !visual) return;

      if (reducedMotion) {
        root.style.setProperty("--sequence-progress", "1");
        gsap.set(visual, { scale: 1, borderRadius: 10 });
        return;
      }

      root.style.setProperty("--sequence-progress", "0");

      const tween = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
          onUpdate: (self) => {
            root.style.setProperty(
              "--sequence-progress",
              String(self.progress),
            );
          },
        },
      });

      tween.fromTo(
        visual,
        { scale: 0.82, borderRadius: 36 },
        { scale: 1, borderRadius: 10, ease: "none" },
        0,
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { dependencies: [reducedMotion], scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className={`relative w-full [--sequence-progress:0] ${scrollHeightClass}`}
    >
      <div className="sticky top-0 flex min-h-screen flex-col justify-center gap-10 px-8 py-16 md:flex-row md:items-center md:gap-16 md:px-14">
        <aside
          className="max-w-sm flex-1 opacity-[calc(0.35+0.65*var(--sequence-progress))] md:translate-y-[calc(24px*(1-var(--sequence-progress)))]"
        >
          {left?.title ? (
            <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
              {left.title}
            </p>
          ) : null}
          {left?.body ? (
            <p className="mt-3 text-balance text-lg text-zinc-800 dark:text-zinc-200">
              {left.body}
            </p>
          ) : null}
        </aside>

        <div
          ref={visualRef}
          className="relative mx-auto aspect-[4/3] w-full max-w-3xl overflow-hidden shadow-2xl shadow-zinc-900/10 will-change-transform"
          style={{ transformOrigin: "center center" }}
        >
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        </div>

        <aside
          className="max-w-sm flex-1 opacity-[calc(0.35+0.65*var(--sequence-progress))] md:translate-y-[calc(24px*(1-var(--sequence-progress)))]"
        >
          {right?.title ? (
            <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
              {right.title}
            </p>
          ) : null}
          {right?.body ? (
            <p className="mt-3 text-balance text-lg text-zinc-800 dark:text-zinc-200">
              {right.body}
            </p>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
