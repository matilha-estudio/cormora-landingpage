import styled, { css } from 'styled-components'
import media from 'styled-media-query'

export const Menu = styled.ul`
  position: absolute;
  top: 0;
  left: 0;
  height: 100vh;
  width: 100vw;
  max-width: 0;
  background: var(--colors-white);
  overflow: hidden;
  list-style: none;
  transition: all 0.2s ease-out;
  z-index: var(--z-index-3);

  #button {
    position: absolute;
    left: var(--spacing-4);
    bottom: var(--spacing-12);
    width: calc(100% - var(--spacing-8));
  }

  li {
    margin-top: var(--spacing-10);
    font-size: var(--font-size-heading-5);
    line-height: var(--line-height-xxl);
    font-weight: var(--font-weight-bold);
    color: var(--colors-purple-400);
  }

  @keyframes slide-fade-in {
    from {
      opacity: 1;
    }
  }

  opacity: 0;
  animation: slide-fade-in 0.5s ease-in-out;

  .menu-btn:checked ~ & {
    @keyframes slide-fade-in {
      from {
        opacity: 0;
      }
    }

    opacity: 1;
    animation: slide-fade-in 0.5s ease-in-out;
    position: fixed;
    max-width: 100vw;
    padding: var(--spacing-14) var(--spacing-8);
  }

  ${media.greaterThan('medium')`
    position: static;
    max-width: 100%;
    height: 56px;
    display: flex;
    flex-direction: row;
    background: transparent;
    margin-left: auto;
    align-items: center;
    width: fit-content;
    gap: var(--spacing-16);
    animation: none;
    opacity: 1;

    #button {
      position: static;
    }

    li {
      margin: 0;
      color: var(--colors-white);
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-semi-bold);
    }
  `}
`

export const NavBar = styled.nav`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  flex-direction: row-reverse;

  a {
    z-index: var(--z-index-5);
  }

  .menu-btn:checked ~ a {
    position: fixed;
    left: var(--spacing-4);

    svg {
      path {
        fill: var(--colors-coral-300);
      }
    }
  }

  .menu-btn {
    display: none;
  }

  .menu-icon {
    margin-left: auto;
    z-index: var(--z-index-6);
  }

  .menu-icon .navicon {
    background: var(--colors-white);
    position: relative;
    display: block;
    height: 2px;
    width: 18px;
    transition: background 0.2s ease-out;
  }

  .menu-icon .navicon:before,
  .menu-icon .navicon:after {
    content: '';
    position: absolute;
    background: var(--colors-white);
    display: block;
    height: 100%;
    transition: all 0.2s ease-out;
    width: 100%;
  }

  .menu-icon .navicon:before {
    top: 5px;
  }

  .menu-icon .navicon:after {
    top: -5px;
  }

  .menu-btn:checked ~ .menu-icon .navicon {
    background: transparent;
    right: 16px;
    position: fixed;
  }

  .menu-btn:checked ~ .menu-icon .navicon:before {
    transform: rotate(-45deg);
  }

  .menu-btn:checked ~ .menu-icon .navicon:after {
    transform: rotate(45deg);
  }

  .menu-btn:checked ~ .menu-icon .navicon:before,
  .menu-btn:checked ~ .menu-icon .navicon:after {
    top: 0;
    background: var(--colors-coral-300);
  }

  ${media.greaterThan('medium')`
    flex-direction: row;

    .menu-icon {
      display: none;
    }
  `}
`

interface WrapperProps {
  theme: 'dark' | 'light'
}

const lightTheme = css`
  background: transparent;

  a {
    color: var(--colors-purple-400);
  }

  .menu-icon .navicon {
    background: var(--colors-coral-300);

    &:before,
    &::after {
      background: var(--colors-coral-300);
    }
  }

  #logo {
    path {
      fill: var(--colors-coral-300);
    }
  }

  ${media.greaterThan('medium')`
    a {
      color: var(--colors-grey-500);
    }
  `}
`

/* TEMPORARY: Coming soon wrapper - remove when re-enabling button */
export const ComingSoonButtonWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 100%;

  a {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: var(--spacing-14);
    background: var(--colors-coral-300);
    border-radius: var(--border-radius-md);
    color: var(--colors-white);
    padding: var(--spacing-04) var(--spacing-08);
    text-decoration: none;
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-bold);
    /* TEMPORARY: Coming soon styles */
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
    /* ORIGINAL: opacity: 1; cursor: pointer; */
    transition: opacity 0.3s ease-in-out;
  }

  ${media.greaterThan('medium')`
    flex-direction: row;
    gap: 8px;
    width: auto;

    a {
      height: var(--spacing-10);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semi-bold);
      padding: 0 var(--spacing-6);
      width: auto;
    }
  `}
`

/* TEMPORARY: Coming soon text - remove when re-enabling button */
export const ComingSoonText = styled.span`
  font-size: var(--font-size-xxs);
  color: var(--colors-grey-400);
  font-weight: var(--font-weight-semi-bold);
  text-transform: uppercase;
  letter-spacing: 0.5px;

  ${media.greaterThan('medium')`
    font-size: 10px;
    color: var(--colors-grey-500);
  `}
`

export const ComingSoonBadge = styled.span`
  display: inline-block;
  background: var(--colors-purple-300);
  color: var(--colors-white);
  font-size: 9px;
  font-weight: var(--font-weight-bold);
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  vertical-align: middle;
  line-height: 1.2;
`

export const Wrapper = styled.header<WrapperProps>`
  background: var(--colors-purple-300);
  max-width: 100vw;
  height: var(--spacing-14);
  ${({ theme }) => theme === 'light' && lightTheme}

  .container {
    display: flex;
    height: 100%;
    z-index: var(--z-index-6);
  }

  ${media.greaterThan('medium')`
    height: var(--spacing-18);

    a {
      transition: color 0.3s ease-in-out;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    #logo {
      width: 160px;
      height: 32px;

      svg {
        transform: scale(1.3);
      }
    }

    a:hover {
      color: ${({ theme }) =>
        theme === 'light'
          ? 'var(--colors-purple-300)'
          : 'var(--colors-coral-300)'};
    }
  `}
`
