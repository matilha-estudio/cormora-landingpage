import styled from 'styled-components'
import media from 'styled-media-query'

export const Wrapper = styled.div`
  .container {
    padding: var(--spacing-8) var(--spacing-10) 0 var(--spacing-10);
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4);
  }

  ${media.greaterThan('medium')`
    .container {
      padding: var(--spacing-8) 0 0 0;
      margin: 0 auto;
      max-width: 800px;
      text-align: center;
    }
  `}
`

export const Title = styled.h2`
  font-size: var(--font-size-heading-5);
  line-height: var(--line-height-xxl);
  color: var(--colors-purple-300);

  ${media.greaterThan('medium')`
    font-size: var(--font-size-heading-3);
    line-height: var(--line-height-2xl);
  `}
`

export const Description = styled.p`
  font-size: var(--font-size-md);
  line-height: var(--line-height-xl);
  color: var(--colors-grey-600);
  font-weight: var(--font-weight-semi-bold);

  ${media.greaterThan('medium')`
    font-size: var(--font-size-lg);
    line-height: var(--line-height-xxl);
  `}
`

export const HeartPin = styled.div`
  display: none;

  ${media.greaterThan('medium')`
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    width: 600px;
    height: 200px;
    overflow: hidden;

    svg {
      position: absolute;
      top: -450px;
      right: -200px;
      transform: rotate(30deg);

      path {
        fill: var(--colors-champagne-300);
      }
    }
  `}
`

export const RegisterPin = styled.div`
  display: none;

  ${media.greaterThan('medium')`
    display: block;
    position: absolute;
    bottom: 0;
    left: 0;
    height: 100%;
    width: 100%;
    overflow: hidden;
    z-index: var(--z-index-2);
    pointer-events: none;

    svg {
      position: absolute;
      top: 0px;
      left: 0;
    }
  `}
`
