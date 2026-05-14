/**
 * Altura de reserva / margem negativa alinhada ao mockup (altura ≈ 2× largura; vazamento = 30% da altura ≈ 0,6× largura).
 * Usa o mesmo teto de largura do mockup na hero (`min(..., 480px)`) e margens típicas.
 */
export const HERO_MOCKUP_BLEED_CLEARANCE_CSS = "calc(0.6 * min(92vw, 480px))";

/** Extra vertical clearance below the hero mockup on narrow viewports — espelhado em `.cormora-s01-below-hero-spacer` em `globals.css`. */
export const HERO_MOCKUP_BLEED_CLEARANCE_MOBILE_EXTRA_CSS = "clamp(2.75rem, 10vw, 4.5rem)";

export const HERO_MOCKUP_BLEED_NEGATIVE_MARGIN_CSS =
  "calc(-0.6 * min(92vw, 480px))";

/** Puxar a coluna da imagem mais para cima (lift fixo em px, além do overlap 10%). */
export const SECTION_1_IMAGE_FIRST_FOLD_LIFT_PX = 600;

/** Margem superior negativa (px) na coluna direita da primeira secção de conteúdo — alinhamento ao scroll com a esquerda (`lg+`). */
export const SECTION_1_RIGHT_COLUMN_NEGATIVE_MARGIN_PX = 150;

/**
 * Primeira secção de conteúdo — margem superior negativa = 10% da altura do asset na largura actual + lift fixo.
 * Altura do bloco ≈ largura × (imageHeight/imageWidth). Aplicar no filho de um bloco `@container`
 * para `100cqw` coincidir com a largura da coluna da imagem.
 */
export function section1ImageOverlapHeroMarginTopCss(
  imageWidth: number,
  imageHeight: number,
): string {
  return `calc(-0.1 * 100cqw * ${imageHeight} / ${imageWidth} - ${SECTION_1_IMAGE_FIRST_FOLD_LIFT_PX}px)`;
}
