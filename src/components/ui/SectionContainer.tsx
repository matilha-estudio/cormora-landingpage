import type { HTMLAttributes, ReactNode } from "react";

export type SectionContainerProps = {
  children: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, "className">;

/**
 * max-w-7xl + padding responsivo (sm/md). Centraliza conteúdo em telas superwide.
 */
export function SectionContainer({ children, className = "", ...rest }: SectionContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-10 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
