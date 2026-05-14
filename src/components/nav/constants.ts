/** Duração do voo da logo (centro do viewport → slot da nav, `LandingNav` + portal). Tipografia da hero começa após isto + gap. */
export const HERO_LOGO_FLIGHT_DURATION_S = 0.85;
/** Pausa após o voo antes do `h1` (timeline da `HeroSection`). */
export const HERO_GAP_AFTER_LOGO_FLIGHT_S = 0.14;

/** Atributo legado no contentor do mockup (fallback se `data-hero-content` não existir). */
export const HERO_MOCKUP_SCROLL_ATTR = "data-hero-mockup";

/**
 * Grelha principal da hero: a nav esconde-se quando o topo deste bloco alcança a faixa sob a logo
 * (`LandingNav`, `start: top top+=112`).
 */
export const HERO_CONTENT_SCROLL_ATTR = "data-hero-content";
