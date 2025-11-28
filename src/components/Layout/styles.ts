import styled, { css } from 'styled-components'
import media from 'styled-media-query'

export const Main = styled.main`
  max-width: 100vw;
`

interface LayoutProps {
  backgroundColor: string
}

const LayoutBackgroundColor = css<LayoutProps>`
  ${({ backgroundColor }) =>
    !!backgroundColor && `background: ${backgroundColor};`}
`

export const Layout = styled.div<LayoutProps>`
  padding: 0;
  display: grid;
  min-height: 100vh;
  height: 100%;
  grid-template-rows: fit-content 1fr fit-content;

  ${media.greaterThan<LayoutProps>('medium')`
    grid-template-rows: var(--spacing-18) 1fr var(--spacing-18);
    ${LayoutBackgroundColor}
  `}
`
