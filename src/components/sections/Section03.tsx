import Image from "next/image";

import { PrimaryCtaLink } from "@/components/ui/PrimaryCtaLink";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SECTION_01_BG } from "@/lib/landing-sections";

export type Section03ImageColumn = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Section03Content = {
  cta: { label: string; href: string };
  columns: readonly Section03ImageColumn[];
};

type Section03Props = {
  id: string;
  content: Section03Content;
};

/**
 * Secção 03: duas colunas de imagens (larguras como na hero) + CTA.
 */
export function Section03({ id, content }: Section03Props) {
  return (
    <section
      id={id}
      aria-label="Secção 03"
      className="m-0 border-0 scroll-mt-24"
      style={{ backgroundColor: SECTION_01_BG }}
    >
      <SectionContainer className="py-12 sm:py-14 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end md:gap-10 xl:gap-12">
          {content.columns.map((col, i) => (
            <div
              key={`${col.src}-${i}`}
              className="flex w-full min-w-0 justify-center md:justify-center"
            >
              <div className="cormora-col-image-grow relative w-full min-w-0 overflow-hidden rounded-[12px] shadow-xl shadow-black/10 ring-1 ring-black/5">
                <div
                  className="relative w-full overflow-hidden"
                  style={{ aspectRatio: `${col.width} / ${col.height}` }}
                >
                  <Image
                    src={col.src}
                    alt={col.alt}
                    fill
                    sizes="(max-width: 767px) 90vw, 45vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 flex justify-center md:mt-20">
          <PrimaryCtaLink href={content.cta.href}>{content.cta.label}</PrimaryCtaLink>
        </div>
      </SectionContainer>
    </section>
  );
}
