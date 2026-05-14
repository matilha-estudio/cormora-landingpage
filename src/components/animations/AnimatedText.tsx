"use client";

import { createElement, useRef } from "react";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";

import { gsap } from "@/lib/gsap-client";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export type AnimatedTextScrollTrigger = NonNullable<
  Parameters<typeof gsap.from>[1]
>["scrollTrigger"];

type AnimatedTextProps = {
  /** Plain text only — SplitType targets the DOM node. */
  children: string;
  as?: "p" | "span" | "h1" | "h2" | "h3";
  className?: string;
  split?: "lines" | "words" | "lines,words";
  scrollTrigger?: AnimatedTextScrollTrigger;
};

export function AnimatedText({
  children,
  as = "p",
  className,
  split = "lines",
  scrollTrigger,
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion) return;

      const instance = new SplitType(el, {
        types: split,
      });

      const targets =
        split === "words"
          ? instance.words
          : split === "lines,words"
            ? instance.words
            : instance.lines;

      if (!targets?.length) {
        instance.revert();
        return;
      }

      gsap.from(targets, {
        y: 32,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.04,
        scrollTrigger: scrollTrigger ?? undefined,
      });

      return () => {
        instance.revert();
      };
    },
    {
      dependencies: [children, split, reducedMotion],
      scope: ref,
    },
  );

  return createElement(as, { ref, className }, children);
}
