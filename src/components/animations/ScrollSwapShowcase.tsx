"use client";

import Image, { type StaticImageData } from "next/image";
import { useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";

import { ScrollTrigger } from "@/lib/gsap-client";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export type ScrollSwapItem = {
  id: string;
  title: string;
  description: string;
  image: string | StaticImageData;
  alt: string;
  badge?: string;
};

type ScrollSwapShowcaseProps = {
  items: ScrollSwapItem[];
  scrollHeightClass?: string;
  sizes?: string;
};

/**
 * Sticky: lista à esquerda, imagem central em crossfade + translateY, detalhe à direita.
 * Layout em 12 colunas a partir de lg (alinhado ao contrato global da landing).
 */
export function ScrollSwapShowcase({
  items,
  scrollHeightClass = "min-h-[280vh]",
  sizes = "(max-width: 767px) 100vw, 42vw",
}: ScrollSwapShowcaseProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  const safeItems = useMemo(() => items ?? [], [items]);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || safeItems.length === 0) return;

      const panels = imageRefs.current;

      const revealIndex = (idx: number) => {
        setActive(idx);
        panels.forEach((el, i) => {
          if (!el) return;
          const on = i === idx;
          el.style.opacity = on ? "1" : "0";
          el.style.transform = on ? "translateY(0)" : "translateY(12px)";
        });
      };

      if (reducedMotion) {
        revealIndex(0);
        return;
      }

      const total = safeItems.length;
      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.55,
        onUpdate: (self) => {
          const idx = Math.min(
            total - 1,
            Math.max(0, Math.round(self.progress * (total - 1 || 1))),
          );
          revealIndex(idx);
        },
      });

      revealIndex(0);

      return () => {
        st.kill();
      };
    },
    { dependencies: [safeItems, reducedMotion], scope: rootRef },
  );

  if (safeItems.length === 0) {
    return null;
  }

  return (
    <div ref={rootRef} className={`relative ${scrollHeightClass}`}>
      <SectionContainer>
        <div className="sticky top-0 grid min-h-screen grid-cols-1 gap-8 py-16 md:grid-cols-12 md:items-center md:gap-6">
          <nav
            className="flex flex-col gap-3 md:col-span-3"
            aria-label="Seções"
          >
            {safeItems.map((item, i) => (
              <div
                key={item.id}
                className={`text-left text-sm transition-colors md:text-base ${
                  i === active
                    ? "font-semibold text-zinc-900 dark:text-zinc-50"
                    : "text-zinc-500"
                }`}
              >
                <span
                  className={`mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle transition-colors ${
                    i === active ? "bg-zinc-900 dark:bg-zinc-50" : "bg-zinc-300"
                  }`}
                />
                {item.title}
              </div>
            ))}
          </nav>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl md:col-span-6">
            {safeItems.map((item, i) => (
              <div
                key={item.id}
                ref={(el) => {
                  imageRefs.current[i] = el;
                }}
                className="absolute inset-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  opacity: i === 0 ? 1 : 0,
                  transform: i === 0 ? "translateY(0)" : "translateY(12px)",
                }}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes={sizes}
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
              {safeItems[active]?.badge ?? "Destaque"}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              {safeItems[active]?.title}
            </h3>
            <p className="mt-4 text-pretty text-zinc-600 dark:text-zinc-300">
              {safeItems[active]?.description}
            </p>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
