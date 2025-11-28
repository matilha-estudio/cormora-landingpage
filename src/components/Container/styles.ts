import styled from 'styled-components'
import media from 'styled-media-query'

export const Container = styled.div`
  padding: 0 var(--spacing-4);
  width: 100%;
  height: fit-content;
  max-width: 1200px;
  margin: 0 auto;

  ${media.greaterThan('medium')`
    padding: 0 24px
  `}
`
