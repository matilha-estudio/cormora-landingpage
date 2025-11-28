import styled from 'styled-components'
import media from 'styled-media-query'

export const Wrapper = styled.div`
  .container {
    padding: var(--spacing-8) var(--spacing-10) 0 var(--spacing-10);
    display: flex;
    flex-direction: column;
    gap: var(--spacing-12);

    ${media.greaterThan('medium')`
      gap: var(--spacing-16);
    `}
  }
`
export const Title = styled.h2`
  font-size: var(--font-size-heading-5);
  line-height: var(--line-height-xxl);
  color: var(--colors-purple-300);

  ${media.greaterThan('medium')`
    text-align: center;
    font-size: var(--font-size-heading-3);
    line-height: var(--line-height-xxl);
  `}
`

export const ContactList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);

  ${media.greaterThan('medium')`
    flex-direction: row;
    margin: 0 auto;
    width: 100%;
    max-width: 900px;
    justify-content: center;
  `}
`

export const ContactItem = styled.div`
  display: grid;
  grid-template-areas:
    'icon title'
    'icon content';
  grid-template-columns: var(--spacing-10) 1fr;
  row-gap: var(--spacing-2);
  column-gap: var(--spacing-6);

  svg {
    grid-area: icon;
    align-self: center;
  }

  ${media.greaterThan('medium')`
    padding: var(--spacing-8);
    width: 100%;
    max-width: 260px;
    height: 160px;
    border-radius: var(--border-radius-lg);
    background: var(--colors-blue-50);

    grid-template-areas:
      'icon title'
    '  content content';
  `}
`

export const ContactTitle = styled.h6`
  grid-area: title;
  line-height: var(--line-height-xxl);
  font-size: var(--font-size-lg);
  color: var(--colors-purple-500);

  ${media.greaterThan('medium')`
    align-self: center;
  `}
`

export const ContactContent = styled.p`
  grid-area: content;
  line-height: var(--line-height-xxl);
  font-weight: var(--font-weight-semi-bold);
  font-size: var(--font-size-lg);
  color: var(--colors-grey-600);
  padding-right: var(--spacing-6);
`

export const HeartPin = styled.div`
  display: none;
  pointer-events: none;

  ${media.greaterThan('medium')`
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    width: 600px;
    height: 200px;
    overflow: hidden;

    svg {
      position: absolute;
      top: -450px;
      left: -200px;
      transform: rotate(30deg);

      path {
        fill: var(--colors-champagne-300);
      }
    }

  `}
`

export const ContactPin = styled.div`
  display: none;
  pointer-events: none;

  ${media.greaterThan('medium')`
    display: block;
    position: absolute;
    bottom: 0;
    right: 0;
    height: 800px;
    width: 600px;
    overflow: hidden;

    svg {
      position: absolute;
      right: -200px;
    }
  `}
`
