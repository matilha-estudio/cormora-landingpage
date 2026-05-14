/**
 * Decoração não interativa: três imagens 56×56 + banner `cormora-criar-roteiro.webp` com movimento suave (CSS).
 * Dentro do wrapper do mockup da hero (`position: relative`, `overflow: visible`).
 *
 * Todos os assets em `public/images/hero/`:
 * — `cormora-voos.webp`
 * — `cormora-seguro.webp`
 * — `cormora-passeios.webp`
 * — `cormora-criar-roteiro.webp`
 */
export function HeroFloatingPlaceholders() {
  const squares = [
    {
      className: "left-[-6%] top-[2%] sm:left-[-4%] sm:top-[3%]",
      motion: "cormora-hero-float-drift",
      duration: "5.4s",
      delay: "0s",
      src: "/images/hero/cormora-voos.webp",
      alt: "",
    },
    {
      className: "right-[-6%] top-[calc(10%_+_200px)] sm:right-[-3%] sm:top-[calc(12%_+_200px)]",
      motion: "cormora-hero-float-soft",
      duration: "6.1s",
      delay: "-1.1s",
      src: "/images/hero/cormora-seguro.webp",
      alt: "",
    },
    {
      className:
        "left-[-28px] bottom-[calc(18%_+_200px)] sm:left-[-28px] sm:bottom-[calc(16%_+_200px)]",
      motion: "cormora-hero-float-soft",
      duration: "5.2s",
      delay: "-1.8s",
      src: "/images/hero/cormora-passeios.webp",
      alt: "",
    },
  ] as const;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[4] overflow-visible"
      aria-hidden
    >
      {squares.map((sq, i) => (
        <div
          key={i}
          className={`${sq.motion} absolute ${sq.className}`}
          style={{
            animationDuration: sq.duration,
            animationDelay: sq.delay,
          }}
        >
          <img
            src={sq.src}
            alt={sq.alt}
            width={56}
            height={56}
            decoding="async"
            className="block h-14 w-14 rounded-none border-0 bg-transparent object-contain shadow-none ring-0 outline-none"
          />
        </div>
      ))}

      <div
        className="cormora-hero-float-drift absolute bottom-[calc(4%_+_300px)] right-[-6%] sm:right-[-4%] sm:bottom-[calc(4%_+_300px)] md:right-[-8%] md:bottom-[calc(4%_+_150px)] lg:bottom-[calc(4%_+_50px)]"
        style={{
          animationDuration: "6.8s",
          animationDelay: "-2.2s",
        }}
      >
        <img
          src="/images/hero/cormora-criar-roteiro.webp"
          alt=""
          width={424}
          height={150}
          decoding="async"
          className="block h-auto w-[min(400px,calc(100vw-3rem))] max-w-[400px] rounded-none border-0 bg-transparent object-contain shadow-none ring-0 outline-none md:max-w-[280px] md:w-[min(280px,calc(100vw-3rem))] lg:max-w-[400px] lg:w-[min(400px,calc(100vw-3rem))]"
        />
      </div>
    </div>
  );
}
