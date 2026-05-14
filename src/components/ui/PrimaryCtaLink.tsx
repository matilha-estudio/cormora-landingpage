"use client";

import Link from "next/link";
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type AnimationEvent,
  type ReactNode,
} from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export const CTA_BRAND_ORANGE = "#FC8B66";

const primaryCtaClassName =
  "relative inline-flex items-center justify-start gap-4 rounded-[8px] px-[40px] py-[32px] text-[24px] font-bold leading-none text-white transition-opacity hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60";

/** Avião (mesmo path que `public/svg/cormora-airplane.svg`), cor = texto via `currentColor`. */
function CtaAirplaneIcon({
  className,
  onAnimationEnd,
}: {
  className?: string;
  onAnimationEnd?: (e: AnimationEvent<SVGSVGElement>) => void;
}) {
  return (
    <svg
      className={className}
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      onAnimationEnd={onAnimationEnd}
    >
      <path
        d="M6 0H8L13 8.5H18.5C19.33 8.5 20 9.17 20 10C20 10.83 19.33 11.5 18.5 11.5H13L8 20H6L8.5 11.5L3 11.5L1.5 14H0L1 10L0 6H1.5L3 8.5L8.5 8.5L6 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

type CtaPhase = "idle" | "flying" | "landed";

type PrimaryCtaLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function PrimaryCtaLink({ href, children, className = "" }: PrimaryCtaLinkProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<CtaPhase>("idle");
  const flyCancelledRef = useRef(false);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const link = linkRef.current;
    const textEl = textRef.current;
    if (!link) return;

    if (phase !== "flying") {
      link.style.removeProperty("--cormora-cta-plane-end-left");
      return;
    }

    const textW = textEl?.offsetWidth ?? 0;
    const gapPx = 16;
    link.style.setProperty("--cormora-cta-plane-end-left", `${textW + gapPx}px`);
  }, [phase]);

  const reset = useCallback(() => {
    flyCancelledRef.current = true;
    setPhase("idle");
  }, []);

  const start = useCallback(() => {
    flyCancelledRef.current = false;
    setPhase((p) => {
      if (p !== "idle") return p;
      return prefersReducedMotion ? "landed" : "flying";
    });
  }, [prefersReducedMotion]);

  const onPlaneFlyEnd = useCallback((e: AnimationEvent<SVGSVGElement>) => {
    if (!e.animationName.includes("cormora-cta-plane-across")) return;
    if (flyCancelledRef.current) return;
    setPhase((prev) => (prev === "flying" ? "landed" : prev));
  }, []);

  const textClass =
    phase === "flying"
      ? "pointer-events-none opacity-0"
      : "opacity-100 transition-opacity duration-200 ease-out";

  return (
    <Link
      ref={linkRef}
      href={href}
      className={`${primaryCtaClassName}${phase === "flying" ? " overflow-hidden" : ""}${
        className ? ` ${className}` : ""
      }`}
      style={{ backgroundColor: CTA_BRAND_ORANGE }}
      onMouseEnter={start}
      onMouseLeave={reset}
    >
      <span ref={textRef} className={textClass}>
        {children}
      </span>

      {/* Largura estável: mesmo slot que o ícone em «landed» (evita saltos idle ↔ landed). */}
      <span className="flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden>
        {phase === "landed" ? <CtaAirplaneIcon className="h-5 w-5 text-white" /> : null}
      </span>

      {phase === "flying" ? (
        <span className="pointer-events-none absolute inset-0" aria-hidden>
          <CtaAirplaneIcon className="cormora-cta-plane-flying h-5 w-5 text-white" onAnimationEnd={onPlaneFlyEnd} />
        </span>
      ) : null}
    </Link>
  );
}
