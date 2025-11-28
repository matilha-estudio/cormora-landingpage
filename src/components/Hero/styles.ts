import styled from 'styled-components'
import media from 'styled-media-query'

export const PictureOrange = styled.picture`
  position: absolute;
  top: 0;
  right: 0;
`

export const PictureChampagne = styled.picture`
  position: absolute;
  left: -20px;
  bottom: -30px;

  ${media.greaterThan('medium')`
    bottom: -60px;
    left: -200px
  `}
`

export const HeroImageFigure = styled.figure`
  position: relative;

  ${media.greaterThan('medium')`
    height: 100%;
  `}
`

export const Wrapper = styled.section`
  background: var(--colors-purple-300);
  z-index: 10;
  height: 500px;
  margin-bottom: 200px;

  .container {
    position: relative;
    z-index: 10;
    height: 100%;
    padding-top: var(--spacing-8);
  }

  ${media.greaterThan('medium')`
    height: calc(1080px - var(--spacing-18));
    margin-bottom: 100px;

    .container {
      padding-top: var(--spacing-14);
      width: 100%;
      text-align: center;
    }
  `}
`

export const HeroImage = styled.picture`
  width: 100%;
  z-index: 10;

  img {
    border-radius: 8px;
  }

  img {
    z-index: 10;
    margin: 0 auto;
    margin-top: var(--spacing-8);
    width: min(343px, calc(100vw - 32px));
    height: 393px;
  }

  ${media.greaterThan('medium')`
    img {
      animation: float-x-soft 15s linear infinite;
      float: left;
      margin-top: var(--spacing-20);
      width: min(756px, calc(100% - 16px));
      height: 813px;
    }
  `}
`

export const CarTag = styled.img`
  position: absolute;
  bottom: 75px;
  left: -10px;
  max-width: 55px;

  ${media.greaterThan('medium')`
    animation: float-top-right-soft 15s linear infinite;
    max-width: 110px;
  `}

  ${media.greaterThan('large')`
    bottom: 250px;
    left: 750px;
  `}
`

export const SecureTag = styled.img`
  position: absolute;
  bottom: 160px;
  right: 0;
  max-width: 55px;

  ${media.greaterThan('medium')`
    animation: float-top-left-soft 15s linear infinite;
    max-width: 120px;
  `}

  ${media.greaterThan('large')`
    bottom: 320px;
    left: 720px;
  `}
`

export const CardSmall = styled.img`
  position: absolute;
  bottom: -50px;
  right: 0;
  max-width: 80px;

  ${media.greaterThan('medium')`
    animation: float-x-soft 15s linear infinite;
    animation-delay: 10s;
    width: 204px;
    height: 206px;
    max-width: none;
  `}

  ${media.greaterThan('large')`
    bottom: 300px;
    left: 1000px;
  `}
`

export const CardBig = styled.img`
  position: absolute;
  bottom: -160px;
  right: 60px;
  max-width: 90px;

  ${media.greaterThan('medium')`
    animation: float-x-soft 15s linear infinite;
    width: 204px;
    height: 206px;
    max-width: none;
  `}

  ${media.greaterThan('medium')`
    bottom: -50px;
    right: 0;
  `}
`

export const Title = styled.h2`
  color: var(--colors-white);
  font-size: var(--font-size-heading-4);
  font-weight: var(--font-weight-normal);
  max-width: 70%;
  padding-left: var(--spacing-4);

  ${media.greaterThan('medium')`
    padding-left: 0;
    max-width: 100%;
    font-size: var(--font-size-heading-1);
  `}
`

export const SubTitle = styled.h6`
  color: var(--colors-white);
  margin-top: var(--spacing-6);
  font-size: var(--font-size-lg);
  font-weight: normal;
  width: 100%;
  padding-left: var(--spacing-4);

  ${media.greaterThan('medium')`
    padding-left: 0;
    font-size: var(--font-size-heading-6);
  `}
`

export const TextContent = styled.div`
  position: relative;
  height: auto;
`
