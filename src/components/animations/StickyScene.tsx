import type { CSSProperties, ReactNode } from "react";

type StickySceneProps = {
  /** Scroll distance this scene occupies (drives pin duration with parent ScrollTrigger). */
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/**
 * Wrapper with generous vertical space for sticky / scrubbed scenes. Pair with ScrollTrigger `end` that matches scroll distance.
 */
export function StickyScene({ className = "", style, children }: StickySceneProps) {
  return (
    <section className={`relative w-full ${className}`} style={style}>
      {children}
    </section>
  );
}
