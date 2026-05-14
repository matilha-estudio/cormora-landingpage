"use client";

import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

type HoverRevealCardProps = {
  src: string | StaticImageData;
  alt: string;
  title: string;
  description?: string;
  footer?: ReactNode;
  sizes?: string;
  className?: string;
};

/**
 * Hover: scale leve na imagem, overlay em gradiente, texto e underline com scaleX.
 */
export function HoverRevealCard({
  src,
  alt,
  title,
  description,
  footer,
  sizes = "(max-width: 768px) 100vw, 33vw",
  className = "",
}: HoverRevealCardProps) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl ${className}`}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden
        />
        <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <span className="block h-px w-8 origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
          <h3 className="mt-3 text-lg font-medium text-white">{title}</h3>
          {description ? (
            <p className="mt-1 text-sm text-white/85">{description}</p>
          ) : null}
          {footer ? <div className="mt-4">{footer}</div> : null}
        </div>
      </div>
    </article>
  );
}
