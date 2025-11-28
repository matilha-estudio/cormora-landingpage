import styled from 'styled-components'
import media from 'styled-media-query'

export const Footer = styled.footer`
  padding: var(--spacing-16) 0 var(--spacing-4);
  background-color: var(--colors-blue-300);
  z-index: 5;

  h4 {
    color: var(--colors-purple-500);
    font-size: var(--font-size-sm);
  }

  .container {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  button {
    z-index: 5;
  }

  ${media.greaterThan('medium')`
    padding: var(--spacing-49) 0 var(--spacing-16);

    h4 {
      font-size: var(--font-size-heading-3);
      font-weight: var(--font-weight-semi-bold);
      line-height: var(--line-height-2xl);
      padding-bottom: var(--spacing-10);
    }
  `}
`
