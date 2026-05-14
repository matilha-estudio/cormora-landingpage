import { PrimaryCtaLink } from "@/components/ui/PrimaryCtaLink";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SECTION_01_BG, SECTION_TEXT_COLOR } from "@/lib/landing-sections";

export type Section04Content = {
  title: string;
  body: string;
  cta: { label: string; href: string };
};

type Section04Props = {
  id: string;
  content: Section04Content;
};

/**
 * Secção 04: em `lg+`, duas colunas 50/50 (título | texto + CTA); mobile empilhado.
 */
export function Section04({ id, content }: Section04Props) {
  return (
    <section
      id={id}
      aria-label="Secção 04"
      className="m-0 flex min-h-0 flex-col border-0 scroll-mt-24"
      style={{ backgroundColor: SECTION_01_BG }}
    >
      <SectionContainer className="flex min-h-0 flex-1 flex-col">
        <div className="grid grid-cols-1 gap-8 pt-0 pb-12 text-center sm:pb-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:text-left xl:gap-12">
          <div className="min-w-0">
            <h2 className="cormora-section-title m-0" style={{ color: SECTION_TEXT_COLOR }}>
              {content.title}
            </h2>
          </div>
          <div className="flex min-w-0 flex-col items-center md:items-start">
            <p className="cormora-section-lede m-0 max-w-3xl md:max-w-none" style={{ color: SECTION_TEXT_COLOR }}>
              {content.body}
            </p>
            <div className="mt-8 flex justify-center md:mt-10">
              <PrimaryCtaLink href={content.cta.href}>{content.cta.label}</PrimaryCtaLink>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
