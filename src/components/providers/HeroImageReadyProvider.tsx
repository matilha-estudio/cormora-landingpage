"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type HeroImageReadyContextValue = {
  /** `true` após o mockup da hero (`rightVisualSrc`) disparar `load` ou `error`, ou já estar em cache (`complete`). */
  heroRightVisualLoaded: boolean;
  markHeroRightVisualLoaded: () => void;
};

const HeroImageReadyContext = createContext<HeroImageReadyContextValue | null>(null);

export function HeroImageReadyProvider({ children }: { children: ReactNode }) {
  const [heroRightVisualLoaded, setHeroRightVisualLoaded] = useState(false);

  const markHeroRightVisualLoaded = useCallback(() => {
    setHeroRightVisualLoaded((prev) => (prev ? prev : true));
  }, []);

  const value = useMemo(
    () => ({ heroRightVisualLoaded, markHeroRightVisualLoaded }),
    [heroRightVisualLoaded, markHeroRightVisualLoaded],
  );

  return (
    <HeroImageReadyContext.Provider value={value}>{children}</HeroImageReadyContext.Provider>
  );
}

/** Fora do provider (ex.: testes), devolve `true` para não bloquear imagens. */
export function useHeroRightVisualLoaded(): boolean {
  const ctx = useContext(HeroImageReadyContext);
  return ctx?.heroRightVisualLoaded ?? true;
}

export function useMarkHeroRightVisualLoaded(): (() => void) | null {
  const ctx = useContext(HeroImageReadyContext);
  return ctx?.markHeroRightVisualLoaded ?? null;
}
