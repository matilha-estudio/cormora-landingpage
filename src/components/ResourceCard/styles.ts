import styled from 'styled-components'
import media from 'styled-media-query'

export const Card = styled.div`
  position: relative;
  padding: var(--spacing-6);
  background: var(--colors-grey-50);
  max-width: 250px;
  height: 160px;
  border-radius: var(--border-radius-lg);
  color: var(--colors-grey-600);
  margin: 0 var(--spacing-2);

  h2,
  h3,
  h4,
  h5,
  h6 {
    font-size: var(--font-size-sm);
    margin-bottom: var(--spacing-1);
  }

  p {
    font-size: var(--font-size-sm);
    line-height: var(--line-height-lg);
  }

  svg {
    position: absolute;
    right: -4px;
    top: -10px;
    transform: scale(0.5);
  }

  ${media.greaterThan('large')`
    padding: var(--spacing-16) var(--spacing-8) var(--spacing-10);
    min-width: 336px;
    height: 240px;
    max-width: 336px;
    max-height: 240px;

    h2,
    h3,
    h4,
    h5,
    h6 {
      font-size: var(--font-size-lg);
      line-height: var(--line-height-xxl);
      margin-bottom: var(--spacing-2);
      white-space: pre;
    }

    p {
      font-size: var(--font-size-md);
      line-height: var(--line-height-xl);
    }

    svg {
      position: absolute;
      right: var(--spacing-6);
      top: var(--spacing-6);
      transform: scale(1);
    }
  `}
`
