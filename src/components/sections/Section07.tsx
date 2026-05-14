import { SectionContainer } from "@/components/ui/SectionContainer";
import { SECTION_01_BG, SECTION_TEXT_COLOR } from "@/lib/landing-sections";

export type Section07Content = {
  title: string;
  body: string;
};

type Section07Props = {
  id: string;
  content: Section07Content;
};

/** Secção 07: em `lg+`, duas colunas 50/50 (título | texto); mobile empilhado. */
export function Section07({ id, content }: Section07Props) {
  return (
    <section
      id={id}
      aria-label="Secção 07"
      className="m-0 border-0 scroll-mt-24"
      style={{ backgroundColor: SECTION_01_BG }}
    >
      <SectionContainer className="py-12 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:text-left xl:gap-12">
          <div className="min-w-0">
            <h2 className="cormora-section-title m-0" style={{ color: SECTION_TEXT_COLOR }}>
              {content.title}
            </h2>
          </div>
          <div className="min-w-0">
            <p className="cormora-section-lede m-0 max-w-3xl md:max-w-none" style={{ color: SECTION_TEXT_COLOR }}>
              {content.body}
            </p>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
