import { SECTION_TEXT_COLOR } from "@/lib/landing-sections";

type SectionPlaceholderProps = {
  index: number;
  id: string;
};

/**
 * Faixa viewport para copy futura entre hero e footer.
 */
export function SectionPlaceholder({ index, id }: SectionPlaceholderProps) {
  return (
    <section
      id={id}
      aria-label={`Secção ${index}`}
      className="m-0 flex min-h-dvh border-0 scroll-mt-24 flex-col items-center justify-center gap-4 bg-white px-4 py-24 text-center"
    >
      <h2 className="cormora-section-title m-0" style={{ color: SECTION_TEXT_COLOR }}>
        Secção {String(index).padStart(2, "0")}
      </h2>
      <span
        className="rounded-full bg-zinc-100 px-4 py-1.5 font-mono text-xs tracking-wide uppercase ring-1 ring-zinc-200/80"
        style={{ color: SECTION_TEXT_COLOR }}
      >
        Placeholder
      </span>
    </section>
  );
}
