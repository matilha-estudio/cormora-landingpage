import Container from 'components/Container'
import * as S from './styles'

const Hero = () => (
  <S.Wrapper>
    <Container>
      <S.Title>
        Menos rotina, <strong>mais roteiros!</strong>
      </S.Title>
      <S.SubTitle>
        <b>Cormora</b> é a solução para <b>criação de orçamentos</b> e{' '}
        <b>gerenciamento de atendimentos</b> no setor de turismo.
      </S.SubTitle>
      <S.HeroImageFigure>
        <S.HeroImage>
          <source
            media="(min-width:768px)"
            srcSet="/img/hero/hero-img-desktop.webp"
          />
          <source
            media="(min-width:768px)"
            srcSet="/img/hero/hero-img-desktop.png"
          />
          <source srcSet="/img/hero/hero-img-mobile.webp" />
          <source srcSet="/img/hero/hero-img-mobile.png" />
          <img src="/img/hero/hero-img-mobile.png" id="img-hero" />
        </S.HeroImage>
        <S.PictureChampagne>
          <source
            media="(min-width:768px)"
            srcSet="/img/pins/desktop/hero-champagne.webp"
          />
          <source
            media="(min-width:768px)"
            srcSet="/img/pins/desktop/hero-champagne.png"
          />
          <source srcSet="/img/pins/mobile/hero-champagne.webp" />
          <source srcSet="/img/pins/mobile/hero-champagne.png" />
          <img src="/img/pins/mobile/hero-champagne.webp" alt="" />
        </S.PictureChampagne>
      </S.HeroImageFigure>
      <picture>
        <source srcSet="/img/hero/hero-tag-veiculo.webp" />
        <source srcSet="/img/hero/hero-tag-veiculo.png" />
        <S.CarTag src="/img/hero/hero-tag-veiculo.png" />
      </picture>
      <picture>
        <source srcSet="/img/hero/hero-tag-seguro.webp" />
        <source srcSet="/img/hero/hero-tag-seguro.png" />
        <S.SecureTag src="/img/hero/hero-tag-seguro.png" />
      </picture>
      <picture>
        <source srcSet="/img/hero/hero-card-small.webp" />
        <source srcSet="/img/hero/hero-card-small.png" />
        <S.CardSmall src="/img/hero-card-small.png" />
      </picture>
      <picture>
        <source srcSet="/img/hero/hero-card-big.webp" />
        <source srcSet="/img/hero/hero-card-big.png" />
        <S.CardBig src="/img/hero-card-big.png" />
      </picture>
    </Container>
    <S.PictureOrange>
      <source
        media="(min-width:768px)"
        srcSet="/img/pins/desktop/header-orange.webp"
      />
      <source
        media="(min-width:768px)"
        srcSet="/img/pins/desktop/header-orange.png"
      />
      <source srcSet="/img/pins/mobile/header-orange.webp" />
      <source srcSet="/img/pins/mobile/header-orange.png" />
      <img src="/img/pins/desktop/header-orange.webp" alt="" />
    </S.PictureOrange>
  </S.Wrapper>
)

export default Hero
