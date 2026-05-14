"use client";

import { useLayoutEffect, useState } from "react";

const QUERY = "(min-width: 768px)";

/** `true` quando o viewport cumpre o breakpoint `md` do Tailwind (≥768px). */
export function useMediaMinMd(): boolean {
  const [match, setMatch] = useState(false);

  useLayoutEffect(() => {
    const mq = window.matchMedia(QUERY);
    const apply = () => setMatch(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return match;
}
