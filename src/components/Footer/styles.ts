import styled, { css } from 'styled-components'
import media from 'styled-media-query'

interface FooterProps {
  isLightMode: boolean
}

const lightTheme = css`
  background: transparent;

  span svg,
  svg {
    path {
      fill: var(--colors-grey-500);
    }
  }

  p {
    color: var(--colors-grey-500);
  }
`

export const Wrapper = styled.footer<FooterProps>`
  background-color: var(--colors-blue-300);
  padding-top: var(--spacing-6);

  p {
    padding: var(--spacing-4) 0;
    font-size: var(--font-size-xxs);
    color: var(--colors-purple-400);
    font-weight: var(--font-weight-semi-bold);
    text-align: center;
  }

  ${(props) => props.isLightMode && lightTheme}

  ${media.greaterThan('medium')`
    padding-top: 0;
    height: 100%;

    .container {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      height: 100%;
      padding: 0;
    }

    p {
      font-size: var(--font-size-md);
      line-height: var(--line-height-xxl);
    }
  `}
`
export const SocialIconsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  svg + svg {
    margin-left: var(--spacing-6);
  }

  ${media.greaterThan('medium')`
    width: 300px;

    a {
      margin-right: 50px;
    }
  `}
`

export const Logo = styled.span`
  display: none;

  ${media.greaterThan('medium')`
    display: block;
    svg {
      path {
        fill: var(--colors-purple-500);
      }
    }
  `}
`

export const CraftedBy = styled.div`
  text-align: center;

  img {
    max-width: 140px;
  }

  ${media.greaterThan('medium')`
    width: 300px;
  `}
`
