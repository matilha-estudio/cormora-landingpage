import styled from 'styled-components'
import ReactSlicKSlider from 'react-slick'
import media from 'styled-media-query'

export const Slider = styled(ReactSlicKSlider)`
  margin-bottom: var(--spacing-8);

  .slick-arrow {
    display: none !important;
  }

  .slick-list {
    padding: 0 !important;
    max-width: 1200px;
  }

  .slick-dots {
    bottom: -40px;

    .dot {
      width: 8px;
      height: 8px;
      background: var(--colors-grey-200);
      border-radius: 50%;
    }

    .slick-active > div {
      background: var(--colors-grey-400);
    }
  }

  /* ${media.greaterThan('medium')`
    .slick-slide {
      width: fit-content !important;
    }
  `} */

  ${media.greaterThan('medium')`
    .slick-track {
      width: 100% !important;
      max-width: 1152px !important;
      opacity: 1;
      align-items: center;
      justify-content: center;
      margin: 0;
    }

    .slick-slide {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-14);
      width: 100% !important;
      max-width: 1152px !important;

      > div {
        display: flex;
        justify-content: space-between;
      }
    }

    .slick-slider {
      width: 100% !important;
      max-width: 1152px !important;
    }
  `}
`
