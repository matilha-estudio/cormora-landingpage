import styled from 'styled-components'
import media from 'styled-media-query'

export const Title = styled.div`
  display: inline-block;
  text-align: center;
  width: 100%;
  margin-bottom: var(--spacing-6);
  color: var(--colors-grey-600);
  font-size: var(--font-size-heading-6);

  ${media.greaterThan('medium')`
    padding-top: var(--spacing-2);
    margin-bottom: var(--spacing-18);
    font-weight: var(--font-weight-bold);
    font-size: var(--font-size-heading-3);
  `}
`

export const Wrapper = styled.section`
  background: var(--colors-white);

  ${media.greaterThan('medium')`
    button {
      display: none;
    }
  `}
`
