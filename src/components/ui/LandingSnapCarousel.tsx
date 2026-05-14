"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

export type LandingSnapCarouselHandle = {
  scrollToSlide: (i: number, behavior?: ScrollBehavior) => void;
};

export type LandingSnapCarouselProps = {
  slides: readonly ReactNode[];
  ariaLabel: string;
  slideLabels: readonly string[];
  reducedMotion: boolean;
  autoplayMs?: number;
  /** Comportamento do scroll em autoplay (defeito `smooth`). */
  autoplayScrollBehavior?: ScrollBehavior;
  className?: string;
  viewportClassName?: string;
  /** Padding horizontal em cada célula de slide (defeito `px-2 sm:px-3`). Use `px-0` para colar ao viewport. */
  slideShellClassName?: string;
  trackClassName?: string;
  userScrollPauseMs?: number;
  /** Duplica 1.º/último slide para loop contínuo. `false` = só slides reais (evita brechas com poucos slides). */
  infinite?: boolean;
  /** `scroll-behavior` no viewport (defeito `smooth`). */
  scrollSmooth?: boolean;
  /** Arrastar horizontal com rato/stylus (`pointerType` ≠ toque); toque usa scroll nativo no viewport. */
  pointerDrag?: boolean;
  /** Pausa o autoplay enquanto o rato estiver sobre o viewport (útil para inspecionar screenshots). */
  pauseAutoplayOnHover?: boolean;
  /** Chamado quando o índice visível muda (scroll, autoplay ou API). */
  onSlideChange?: (index: number) => void;
};

const DEFAULT_USER_SCROLL_PAUSE_MS = 6500;
const SCROLL_END_FALLBACK_MS = 55;

/** `scrollend` (Chromium); Safari mais antigo usa debounce no `scroll`. */
function supportsScrollEnd(): boolean {
  return typeof window !== "undefined" && "onscrollend" in window;
}

export const LandingSnapCarousel = forwardRef<LandingSnapCarouselHandle, LandingSnapCarouselProps>(
  function LandingSnapCarousel(
    {
      slides,
      ariaLabel,
      slideLabels,
      reducedMotion,
      autoplayMs = 0,
      autoplayScrollBehavior = "smooth",
      className = "",
      viewportClassName = "",
      slideShellClassName = "px-2 sm:px-3",
      trackClassName = "",
      userScrollPauseMs = DEFAULT_USER_SCROLL_PAUSE_MS,
      infinite: infiniteProp = true,
      scrollSmooth = true,
      pointerDrag = true,
      pauseAutoplayOnHover = false,
      onSlideChange,
    },
    ref,
  ) {
    const viewportRef = useRef<HTMLDivElement>(null);
    const pointerDragActiveRef = useRef(false);
    const pointerDragIdRef = useRef<number>(-1);
    const hoverPauseRef = useRef(false);
    const pointerLastXRef = useRef(0);
    const [index, setIndex] = useState(0);
    const indexRef = useRef(0);
    const pauseUntilRef = useRef(0);
    const rafScrollRef = useRef<number | null>(null);
    const lastWidthRef = useRef(0);
    const isJumpingRef = useRef(false);
    const scrollEndDebounceRef = useRef<number | null>(null);

    const n = slides.length;
    const safeIndex = n === 0 ? 0 : Math.min(index, n - 1);
    const infinite = infiniteProp && n > 1;

    useEffect(() => {
      indexRef.current = safeIndex;
    }, [safeIndex]);

    useEffect(() => {
      onSlideChange?.(safeIndex);
    }, [onSlideChange, safeIndex]);

    const bumpUserPause = useCallback(() => {
      pauseUntilRef.current = Date.now() + userScrollPauseMs;
    }, [userScrollPauseMs]);

    const scrollToIndex = useCallback(
      (realI: number, behavior: ScrollBehavior = "smooth") => {
        const el = viewportRef.current;
        if (!el || n <= 0) return;
        const w = el.clientWidth;
        if (w <= 0) return;
        const nextReal = ((realI % n) + n) % n;
        const ext = infinite ? nextReal + 1 : nextReal;
        el.scrollTo({ left: ext * w, behavior });
        setIndex(nextReal);
        indexRef.current = nextReal;
      },
      [infinite, n],
    );

    useImperativeHandle(
      ref,
      () => ({
        scrollToSlide: (i: number, behavior: ScrollBehavior = "smooth") => {
          bumpUserPause();
          scrollToIndex(i, behavior);
        },
      }),
      [bumpUserPause, scrollToIndex],
    );

    const applyInfiniteScrollEnd = useCallback(() => {
      const el = viewportRef.current;
      if (!el || !infinite || n <= 1) return;
      if (pointerDragActiveRef.current) return;
      const w = el.clientWidth;
      if (w <= 0) return;
      let ext = Math.round(el.scrollLeft / w);
      if (ext < 1) {
        isJumpingRef.current = true;
        el.scrollTo({ left: n * w, behavior: "auto" });
        ext = n;
      } else if (ext > n) {
        isJumpingRef.current = true;
        el.scrollTo({ left: w, behavior: "auto" });
        ext = 1;
      }
      const real = ext - 1;
      if (real !== indexRef.current) bumpUserPause();
      indexRef.current = real;
      setIndex(real);
      requestAnimationFrame(() => {
        isJumpingRef.current = false;
      });
    }, [bumpUserPause, infinite, n]);

    const endPointerDrag = useCallback((e: PointerEvent<HTMLDivElement>) => {
      if (!pointerDragActiveRef.current || e.pointerId !== pointerDragIdRef.current) return;
      pointerDragActiveRef.current = false;
      pointerDragIdRef.current = -1;
      const el = viewportRef.current;
      try {
        el?.releasePointerCapture(e.pointerId);
      } catch {
        /* already released */
      }
      bumpUserPause();
    }, [bumpUserPause]);

    const onPointerDown = useCallback(
      (e: PointerEvent<HTMLDivElement>) => {
        if (!pointerDrag || reducedMotion) return;
        if (e.pointerType === "touch") return;
        if (e.button !== 0) return;
        const el = viewportRef.current;
        if (!el) return;
        pointerDragActiveRef.current = true;
        pointerDragIdRef.current = e.pointerId;
        pointerLastXRef.current = e.clientX;
        el.setPointerCapture(e.pointerId);
      },
      [pointerDrag, reducedMotion],
    );

    const onPointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
      if (!pointerDragActiveRef.current || e.pointerId !== pointerDragIdRef.current) return;
      const el = viewportRef.current;
      if (!el) return;
      const dx = e.clientX - pointerLastXRef.current;
      pointerLastXRef.current = e.clientX;
      el.scrollLeft -= dx;
    }, []);

    const onPointerUpOrCancel = useCallback(
      (e: PointerEvent<HTMLDivElement>) => {
        if (!pointerDrag || reducedMotion) return;
        endPointerDrag(e);
      },
      [endPointerDrag, pointerDrag, reducedMotion],
    );

    const onScroll = useCallback(() => {
      const el = viewportRef.current;
      if (!el || n <= 0) return;
      if (rafScrollRef.current != null) cancelAnimationFrame(rafScrollRef.current);
      rafScrollRef.current = requestAnimationFrame(() => {
        rafScrollRef.current = null;
        if (isJumpingRef.current) return;
        const w = el.clientWidth;
        if (w <= 0) return;

        if (infinite) {
          const ext = Math.round(el.scrollLeft / w);
          if (ext >= 1 && ext <= n) {
            const real = ext - 1;
            if (real !== indexRef.current) bumpUserPause();
            if (real !== indexRef.current) {
              indexRef.current = real;
              setIndex(real);
            }
          }
          if (!supportsScrollEnd() && !pointerDragActiveRef.current) {
            if (scrollEndDebounceRef.current != null) clearTimeout(scrollEndDebounceRef.current);
            scrollEndDebounceRef.current = window.setTimeout(() => {
              scrollEndDebounceRef.current = null;
              applyInfiniteScrollEnd();
            }, SCROLL_END_FALLBACK_MS);
          }
          return;
        }

        const next = Math.round(el.scrollLeft / w);
        const clamped = Math.max(0, Math.min(n - 1, next));
        if (clamped !== indexRef.current) bumpUserPause();
        if (clamped !== indexRef.current) {
          indexRef.current = clamped;
          setIndex(clamped);
        }
      });
    }, [applyInfiniteScrollEnd, bumpUserPause, infinite, n]);

    useEffect(() => {
      return () => {
        if (rafScrollRef.current != null) cancelAnimationFrame(rafScrollRef.current);
        if (scrollEndDebounceRef.current != null) clearTimeout(scrollEndDebounceRef.current);
      };
    }, []);

    useEffect(() => {
      const el = viewportRef.current;
      if (!el || !infinite || !supportsScrollEnd()) return;
      el.addEventListener("scrollend", applyInfiniteScrollEnd);
      return () => el.removeEventListener("scrollend", applyInfiniteScrollEnd);
    }, [applyInfiniteScrollEnd, infinite]);

    const autoplayActive = !reducedMotion && autoplayMs > 0 && n > 1;

    useEffect(() => {
      if (!autoplayActive) return;
      const id = window.setInterval(() => {
        if (Date.now() < pauseUntilRef.current) return;
        if (pointerDragActiveRef.current) return;
        const el = viewportRef.current;
        if (!el) return;
        if (el.matches(":focus-within")) return;
        if (pauseAutoplayOnHover && hoverPauseRef.current) return;
        const next = (indexRef.current + 1) % n;
        scrollToIndex(next, autoplayScrollBehavior);
      }, autoplayMs);
      return () => window.clearInterval(id);
    }, [autoplayActive, autoplayMs, autoplayScrollBehavior, n, pauseAutoplayOnHover, scrollToIndex]);

    const syncScrollToRealIndex = useCallback(() => {
      const el = viewportRef.current;
      if (!el || n <= 0) return;
      const w = el.clientWidth;
      if (w <= 0) return;
      const real = Math.min(Math.max(0, indexRef.current), n - 1);
      if (real !== indexRef.current) {
        indexRef.current = real;
        setIndex(real);
      }
      const ext = infinite ? real + 1 : real;
      isJumpingRef.current = true;
      el.scrollTo({ left: ext * w, behavior: "auto" });
      requestAnimationFrame(() => {
        isJumpingRef.current = false;
      });
    }, [infinite, n]);

    useLayoutEffect(() => {
      const el = viewportRef.current;
      if (!el || n <= 0) return;
      const w = el.clientWidth;
      if (w <= 0) return;
      lastWidthRef.current = w;
      syncScrollToRealIndex();
    }, [n, syncScrollToRealIndex]);

    useEffect(() => {
      const el = viewportRef.current;
      if (!el || n <= 0) return;
      const ro = new ResizeObserver(() => {
        const w = el.clientWidth;
        if (w <= 0 || Math.abs(w - lastWidthRef.current) < 2) return;
        lastWidthRef.current = w;
        syncScrollToRealIndex();
      });
      ro.observe(el);
      return () => ro.disconnect();
    }, [n, syncScrollToRealIndex]);

    if (n === 0) return null;

    const trackSlides = infinite
      ? [
          <div
            key="cormora-carousel-clone-before"
            className={`w-full min-w-full shrink-0 snap-center snap-always ${slideShellClassName}`}
            aria-hidden
          >
            {slides[n - 1]}
          </div>,
          ...slides.map((node, i) => (
            <div
              key={`cormora-carousel-slide-${i}`}
              className={`w-full min-w-full shrink-0 snap-center snap-always ${slideShellClassName}`}
              aria-hidden={i !== safeIndex}
            >
              {node}
            </div>
          )),
          <div
            key="cormora-carousel-clone-after"
            className={`w-full min-w-full shrink-0 snap-center snap-always ${slideShellClassName}`}
            aria-hidden
          >
            {slides[0]}
          </div>,
        ]
      : slides.map((node, i) => (
          <div
            key={`cormora-carousel-slide-${i}`}
            className={`w-full min-w-full shrink-0 snap-center snap-always ${slideShellClassName}`}
            aria-hidden={i !== safeIndex}
          >
            {node}
          </div>
        ));

    return (
      <div
        className={`relative ${className}`}
        onFocusCapture={() => {
          pauseUntilRef.current = Date.now() + userScrollPauseMs;
        }}
      >
        <p className="sr-only" aria-live="polite">
          {slideLabels[safeIndex] ?? ""}
        </p>
        <div
          ref={viewportRef}
          role="region"
          aria-roledescription="carrossel"
          aria-label={ariaLabel}
          tabIndex={0}
          data-lenis-prevent-horizontal
          className={`flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden [touch-action:pan-x_pan-y] ${
            scrollSmooth ? "scroll-smooth" : "scroll-auto"
          } [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            pointerDrag && !reducedMotion ? "cursor-grab active:cursor-grabbing select-none " : ""
          }${viewportClassName}`}
          onScroll={onScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUpOrCancel}
          onPointerCancel={onPointerUpOrCancel}
          onMouseEnter={
            pauseAutoplayOnHover
              ? () => {
                  hoverPauseRef.current = true;
                }
              : undefined
          }
          onMouseLeave={
            pauseAutoplayOnHover
              ? () => {
                  hoverPauseRef.current = false;
                }
              : undefined
          }
        >
          <div className={`flex min-h-0 w-full min-w-0 ${trackClassName}`}>{trackSlides}</div>
        </div>

        {n > 1 ? (
          <>
            <button
              type="button"
              className="sr-only"
              aria-label="Slide anterior"
              onClick={() => {
                bumpUserPause();
                scrollToIndex(indexRef.current - 1);
              }}
            >
              Anterior
            </button>
            <button
              type="button"
              className="sr-only"
              aria-label="Slide seguinte"
              onClick={() => {
                bumpUserPause();
                scrollToIndex(indexRef.current + 1);
              }}
            >
              Seguinte
            </button>
          </>
        ) : null}
      </div>
    );
  },
);

LandingSnapCarousel.displayName = "LandingSnapCarousel";
