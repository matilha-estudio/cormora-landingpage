"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useGSAP } from "@gsap/react";

import { gsap, ScrollTrigger } from "@/lib/gsap-client";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

import {
  HERO_CONTENT_SCROLL_ATTR,
  HERO_LOGO_FLIGHT_DURATION_S,
  HERO_MOCKUP_SCROLL_ATTR,
} from "./constants";

type LandingNavProps = {
  heroId: string;
  logoSrc: string;
  logoAlt: string;
};

/** +10% sobre o tamanho base no topo; −15% sobre o mesmo base após o scrub dos primeiros px. */
const LOGO_SCALE_FROM = 1.1;
const LOGO_SCALE_TO = 0.85;

/** Centro vertical do voo (fracção da altura do viewport). */
const LOGO_FLIGHT_START_Y_VH = 0.42;
/** Escala inicial do clone durante o voo. */
const LOGO_FLIGHT_START_SCALE = 1.22;

/**
 * Navbar fixa transparente só com logo.
 * **Load:** clone da logo num **portal** (`document.body`, `z-[200]`) anima do **centro da viewport** até ao rect do slot da nav; depois o clone some e a logo real (`data-landing-logo`) aparece. Com `prefers-reduced-motion: reduce` não há voo.
 * Nos primeiros ~120px na hero: padding + scale da logo (scrub).
 * Fade out quando o conteúdo da hero (`data-hero-content`) alcança a faixa sob a logo.
 */
export function LandingNav({ heroId, logoSrc, logoAlt }: LandingNavProps) {
  const navRootRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const logoIntroRef = useRef<HTMLSpanElement>(null);
  const flyOverlayRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useGSAP(
    () => {
      const intro = logoIntroRef.current;
      const fly = flyOverlayRef.current;
      const wrap = logoWrapRef.current;
      if (!intro || !wrap) return;

      if (reducedMotion) {
        gsap.set(intro, { autoAlpha: 1, clearProps: "opacity,visibility" });
        if (fly) gsap.set(fly, { autoAlpha: 0, pointerEvents: "none" });
        return;
      }

      if (!portalReady || !fly) {
        gsap.set(intro, { autoAlpha: 0 });
        return;
      }

      gsap.set(intro, { autoAlpha: 0 });

      let flightTween: gsap.core.Tween | null = null;
      let raf = 0;

      const runFlight = () => {
        const r = wrap.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) return;

        const startX = window.innerWidth / 2 - r.width / 2;
        const startY = window.innerHeight * LOGO_FLIGHT_START_Y_VH - r.height / 2;

        gsap.set(fly, {
          position: "fixed",
          left: 0,
          top: 0,
          width: r.width,
          height: r.height,
          x: startX,
          y: startY,
          scale: LOGO_FLIGHT_START_SCALE,
          transformOrigin: "50% 50%",
          autoAlpha: 1,
          pointerEvents: "none",
          zIndex: 200,
        });

        flightTween = gsap.to(fly, {
          x: r.left,
          y: r.top,
          scale: 1,
          duration: HERO_LOGO_FLIGHT_DURATION_S,
          ease: "power3.inOut",
          onComplete: () => {
            gsap.set(fly, { autoAlpha: 0, pointerEvents: "none" });
            gsap.set(intro, { autoAlpha: 1, clearProps: "opacity,visibility" });
            queueMicrotask(() => ScrollTrigger.refresh());
          },
        });
      };

      raf = requestAnimationFrame(() => {
        requestAnimationFrame(runFlight);
      });

      return () => {
        cancelAnimationFrame(raf);
        flightTween?.kill();
        gsap.killTweensOf([fly, intro]);
      };
    },
    { dependencies: [reducedMotion, logoSrc, portalReady] },
  );

  useGSAP(
    () => {
      const navRoot = navRootRef.current;
      const inner = innerRef.current;
      const logoWrap = logoWrapRef.current;

      const cleanups: (() => void)[] = [];

      const dur = reducedMotion ? 0 : 0.25;

      /** Esconder / revelar quando o topo da grelha da hero entra na faixa sob a logo */
      if (navRoot) {
        gsap.set(navRoot, { autoAlpha: 1, y: 0 });
        const triggerEl =
          document.querySelector<HTMLElement>(`[${HERO_CONTENT_SCROLL_ATTR}]`) ??
          document.querySelector<HTMLElement>(`[${HERO_MOCKUP_SCROLL_ATTR}]`);
        if (triggerEl) {
          const hideSt = ScrollTrigger.create({
            trigger: triggerEl,
            start: "top top+=112",
            onEnter: () => {
              gsap.to(navRoot, {
                autoAlpha: 0,
                y: -24,
                duration: dur,
                ease: "power2.in",
                overwrite: "auto",
              });
            },
            onLeaveBack: () => {
              gsap.to(navRoot, {
                autoAlpha: 1,
                y: 0,
                duration: dur,
                ease: "power2.out",
                overwrite: "auto",
              });
            },
          });
          cleanups.push(() => hideSt.kill());
          requestAnimationFrame(() => ScrollTrigger.refresh());
        }
      }

      if (!inner || !logoWrap) {
        return () => cleanups.forEach((fn) => fn());
      }

      const fromPx = 40;
      const toPx = 24;

      if (reducedMotion) {
        gsap.set(inner, { paddingTop: toPx, paddingBottom: toPx });
        gsap.set(logoWrap, { scale: 1 });
        return () => cleanups.forEach((fn) => fn());
      }

      const tweenGroup = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: `#${heroId}`,
          start: "top top",
          end: "+=120",
          scrub: 0.65,
        },
      });

      tweenGroup.fromTo(
        inner,
        { paddingTop: fromPx, paddingBottom: fromPx },
        { paddingTop: toPx, paddingBottom: toPx },
        0,
      );
      tweenGroup.fromTo(
        logoWrap,
        { scale: LOGO_SCALE_FROM },
        { scale: LOGO_SCALE_TO },
        0,
      );

      cleanups.unshift(() => {
        tweenGroup.scrollTrigger?.kill();
        tweenGroup.kill();
      });

      return () => cleanups.forEach((fn) => fn());
    },
    { dependencies: [heroId, reducedMotion] },
  );

  const flyPortal =
    portalReady &&
    typeof document !== "undefined" &&
    createPortal(
      <div
        ref={flyOverlayRef}
        className="pointer-events-none overflow-visible"
        aria-hidden
      >
        <Image
          src={logoSrc}
          alt=""
          width={240}
          height={48}
          sizes="(max-width: 640px) 160px, 180px"
          className="block h-8 w-auto sm:h-9"
          fetchPriority="low"
        />
      </div>,
      document.body,
    );

  return (
    <>
      <nav
        ref={navRootRef}
        className="fixed left-0 right-0 top-0 z-[1] bg-transparent pointer-events-none"
        aria-label="Principal"
      >
        <div className="pointer-events-auto w-full px-6 sm:px-8 md:px-10">
          <div ref={innerRef} className="flex items-center justify-center">
            <Link
              href="/"
              className="inline-flex py-3 outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-md"
            >
              <span
                ref={logoWrapRef}
                data-nav-logo-target
                className="inline-flex shrink-0 origin-center will-change-transform"
              >
                <span
                  ref={logoIntroRef}
                  data-landing-logo
                  className="inline-flex will-change-transform"
                >
                  <Image
                    src={logoSrc}
                    alt={logoAlt}
                    width={240}
                    height={48}
                    sizes="(max-width: 640px) 160px, 180px"
                    className="block h-8 w-auto sm:h-9"
                    priority
                  />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </nav>
      {flyPortal}
    </>
  );
}
