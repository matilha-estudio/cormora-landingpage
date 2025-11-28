import styled from 'styled-components'
import media from 'styled-media-query'
import { motion } from 'framer-motion'

export const Resume = styled.section`
  position: relative;
  background: var(--colors-purple-300);
  max-height: 2050px;
  max-width: 100%;
  overflow-x: clip;
  overflow-y: visible;

  ${media.greaterThan('medium')`
    overflow-x: visible;
    overflow-y: visible;
    background: var(--colors-blue-300);
  `}
`

export const PicturePurple = styled.picture`
  position: absolute;
  top: -215px;
  right: 0;

  ${media.greaterThan('medium')`
    top: -300px;
    right: none;
    left: 0;

    img {
      width: 400px;
    }
  `}

  ${media.greaterThan('large')`
    top: -525px;
    right: none;
    left: 0;

    img {
      width: 700px;
    }
  `}
`

export const Image = styled.img`
  background: var(--colors-purple-300);
  margin: var(--spacing-6) 0;

  &.timeline-mobile {
    width: 253px;
    border-radius: 12px;
    box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.3);
  }

  ${media.greaterThan('medium')`
    display: none;
  `}
`

export const AnimatedBackground = styled(motion.div)`
  display: none;

  ${media.greaterThan('medium')`
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--colors-purple-500);
  `};
`

export const CardContainer = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  transform: translateY(calc(var(--spacing-8) * -1));

  ${media.greaterThan('medium')`
    align-items: flex-start;
    transform: none;
  `}
`

export const CardImage = styled(motion.div)`
  display: none;

  ${media.greaterThan('medium')`
    display: block;
    position: relative;
    z-index: 10;
    overflow: hidden;
    width: 100%;
    border-radius: var(--border-radius-lg);
    background: var(--colors-white);
    box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.3);
    transform: translateY(calc(var(--spacing-10) * -1));

    .image-1, .image-2 {
      padding: var(--spacing-6);
      padding-bottom: var(--spacing-6);
      max-width: 100%;
    }
  `}
`

export const PictureOrange = styled.picture`
  position: absolute;
  left: -53px;
  bottom: -50px;
  z-index: 10;

  ${media.greaterThan('medium')`
    display: none;
  `}
`

export const PictureChampagne = styled.picture`
  position: absolute;
  right: -62px;
  bottom: -50px;
  z-index: 10;

  img {
    max-width: 130px;
    width: 100%;
  }

  ${media.greaterThan('medium')`
    display: none;
  `}
`

export const Content = styled.div`
  ${media.greaterThan('medium')`
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: var(--spacing-30);
    height: 1850px;

    .image-timeline {
      position: relative;
      z-index: 20;
      display: block;
      width: 100%;
      height: 100%;
      transform: translateY(calc(var(--spacing-10) * -1));
      border-radius: var(--border-radius-lg);
      max-height: fit-content;
      box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.3);

      img {
        border-radius: var(--border-radius-lg);
        width: 100%;
      }
    }
  `}
`

export const TimelineContent = styled.div`
  position: relative;
  z-index: 10;
  overflow: hidden;
`

export const Card = styled.div`
  position: relative;
  max-width: 250px;
  padding: var(--spacing-6);
  border-radius: var(--border-radius-lg);
  background: var(--colors-white);
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.3);

  & + & {
    margin-top: var(--spacing-6);
  }

  ${media.greaterThan('medium')`
    background: transparent;
    box-shadow: none;
    padding: 0;
    margin-top: var(--spacing-40);
    max-width: 290px;

    & + & {
      margin-top: var(--spacing-40);
    }

    &.card-timeline {
      display: none;
    }
  `}
`

interface isWhiteProps {
  isWhite?: boolean
}

export const CardTitle = styled(motion.h5)<isWhiteProps>`
  color: ${({ isWhite }) =>
    isWhite ? 'var(--colors-white)' : 'var(--colors-purple-500)'};
  font-size: var(--font-size-heading-6);

  ${media.greaterThan('medium')`
    font-size: var(--font-size-heading-3);
    line-height: var(--line-height-2xl);
  `}
`

export const CardDescription = styled(motion.p)<isWhiteProps>`
  color: var(--colors-purple-500);
  margin-top: var(--spacing-2);
  font-size: var(--font-size-sm);
  line-height: var(--line-height-lg);

  ${media.greaterThan<isWhiteProps>('medium')`
    margin-top: var(--spacing-2);
    color: ${({ isWhite }) =>
      isWhite ? 'var(--colors-white)' : 'var(--colors-purple-500)'};
    font-size: var(--font-size-lg);
    line-height: var(--line-height-xxl);
  `}
`

export const HeartPin = styled.picture`
  position: absolute;
  bottom: -200px;
  z-index: -10;

  ${media.greaterThan('medium')`
    z-index: 1;
  `}
`

export const DoublePin = styled.picture`
  display: none;

  ${media.greaterThan('medium')`
    display: block;
    position: absolute;
    z-index: 3;
    bottom: 50%;
    right: 0;
  `}
`
