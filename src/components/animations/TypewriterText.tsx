"use client";

import { useEffect, useState } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type TypewriterTextProps = {
  text: string;
  /** Milliseconds between characters */
  speedMs?: number;
  /** Delay before typing starts */
  initialDelayMs?: number;
  className?: string;
  /** Blinking cursor suffix */
  cursor?: boolean;
};

export function TypewriterText({
  text,
  speedMs = 42,
  initialDelayMs = 0,
  className,
  cursor = true,
}: TypewriterTextProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [visibleCount, setVisibleCount] = useState(reducedMotion ? text.length : 0);

  useEffect(() => {
    if (reducedMotion) {
      setVisibleCount(text.length);
      return;
    }

    let cancelled = false;
    let count = 0;

    const start = () => {
      const tick = () => {
        if (cancelled) return;
        count += 1;
        setVisibleCount(Math.min(count, text.length));
        if (count < text.length) {
          window.setTimeout(tick, speedMs);
        }
      };
      window.setTimeout(tick, initialDelayMs);
    };

    start();

    return () => {
      cancelled = true;
    };
  }, [text, speedMs, initialDelayMs, reducedMotion]);

  const shown = text.slice(0, visibleCount);

  return (
    <span className={className}>
      {shown}
      {cursor && visibleCount < text.length ? (
        <span className="ml-0.5 inline-block animate-pulse opacity-70">|</span>
      ) : null}
    </span>
  );
}
