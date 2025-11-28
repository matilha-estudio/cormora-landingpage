import { css } from 'styled-components'

export const theme = css`
  :root {
    /* colors */

    /* coral */
    --colors-coral-50: #fed1c2;
    --colors-coral-100: #fdb9a3;
    --colors-coral-200: #fda285;
    --colors-coral-300: #fc8b66;
    --colors-coral-400: #ca6f52;
    --colors-coral-500: #97533d;
    --colors-coral-600: #7e4633;

    /* champagne */
    --colors-champagne-50: #ffefdc;
    --colors-champagne-100: #ffe7cb;
    --colors-champagne-200: #ffdfb9;
    --colors-champagne-300: #ffd7a8;
    --colors-champagne-400: #ccac86;
    --colors-champagne-500: #998165;
    --colors-champagne-600: #665643;

    /* purple */
    --colors-purple-50: #cfb8fc;
    --colors-purple-100: #b694fa;
    --colors-purple-200: #9e71f9;
    --colors-purple-300: #864df7;
    --colors-purple-400: #6b3ec6;
    --colors-purple-500: #502e94;
    --colors-purple-600: #361f63;

    /* blue */
    --colors-blue-50: #ebe9fd;
    --colors-blue-100: #e0defc;
    --colors-blue-200: #d6d3fb;
    --colors-blue-300: #ccc8fa;
    --colors-blue-400: #a3a0c8;
    --colors-blue-500: #7a7896;
    --colors-blue-600: #64627d;

    /* success */
    --colors-success-50: #a3e9c7;
    --colors-success-100: #a3e9c7;
    --colors-success-200: #47d490;
    --colors-success-300: #19c974;
    --colors-success-400: #14a15d;
    --colors-success-500: #0f7946;
    --colors-success-600: #0d653a;

    /* warning */
    --colors-warning-50: #fde4aa;
    --colors-warning-100: #fcd77f;
    --colors-warning-200: #fbc955;
    --colors-warning-300: #fabc2a;
    --colors-warning-400: #c89622;
    --colors-warning-500: #967119;
    --colors-warning-600: #644b11;

    /* error */
    --colors-error-50: #ffb9bc;
    --colors-error-100: #ff959a;
    --colors-error-200: #ff7279;
    --colors-error-300: #ff4f57;
    --colors-error-400: #cc3f46;
    --colors-error-500: #992f34;
    --colors-error-600: #662023;

    /* grey */
    --colors-grey-50: #f7f8ff;
    --colors-grey-100: #ebedf7;
    --colors-grey-200: #dfe1ed;
    --colors-grey-300: #c5c5d6;
    --colors-grey-400: #a8acbf;
    --colors-grey-500: #9095ab;
    --colors-grey-600: #696e80;

    /* black */
    --colors-black: #170c2e;

    /* white */
    --colors-white: #fff;
    --colors-white-50: rgba(255, 255, 255, 0.3);
    --colors-white-100: rgba(255, 255, 255, 0.4);
    --colors-white-200: rgba(255, 255, 255, 0.5);
    --colors-white-300: rgba(255, 255, 255, 0.6);
    --colors-white-400: rgba(255, 255, 255, 0.7);
    --colors-white-500: rgba(255, 255, 255, 0.8);

    /* font size */

    /* heading */
    --font-size-heading-1: 4rem;
    --font-size-heading-2: 3rem;
    --font-size-heading-3: 2rem;
    --font-size-heading-4: 1.75rem;
    --font-size-heading-5: 1.5rem;
    --font-size-heading-6: 1.25rem;

    /* text */
    --font-size-lg: 1.125rem;
    --font-size-md: 1rem;
    --font-size-sm: 0.875rem;
    --font-size-xs: 0.75rem;
    --font-size-xxs: 0.625rem;

    /* letter spacing */
    --letter-spacing-md: 0.08rem;

    /* line height */
    --line-height-2xl: 2.5rem;
    --line-height-xxl: 2rem;
    --line-height-xl: 1.5rem;
    --line-height-lg: 1.25rem;
    --line-height-md: 1rem;

    /* font weight */
    --font-weight-bold: 800;
    --font-weight-semi-bold: 600;
    --font-weight-normal: 400;

    /* spacing */
    --spacing-px: 1px;
    --spacing-0: 0;
    --spacing-0-5: 0.125rem;
    --spacing-1: 0.25rem;
    --spacing-1-5: 0.375rem;
    --spacing-2: 0.5rem;
    --spacing-2-5: 0.625rem;
    --spacing-3: 0.75rem;
    --spacing-3-5: 0.875rem;
    --spacing-4: 1rem;
    --spacing-5: 1.25rem;
    --spacing-6: 1.5rem;
    --spacing-7: 1.75rem;
    --spacing-8: 2rem;
    --spacing-9: 2.25rem;
    --spacing-10: 2.5rem;
    --spacing-11: 2.75rem;
    --spacing-12: 3rem;
    --spacing-14: 3.5rem;
    --spacing-16: 4rem;
    --spacing-18: 4.5rem;
    --spacing-20: 5rem;
    --spacing-24: 6rem;
    --spacing-25: 6.25rem;
    --spacing-26: 6.5rem;
    --spacing-28: 7rem;
    --spacing-32: 8rem;
    --spacing-36: 9rem;
    --spacing-40: 10rem;
    --spacing-44: 11rem;
    --spacing-48: 12rem;
    --spacing-49: 12.25rem;
    --spacing-52: 13rem;
    --spacing-56: 14rem;
    --spacing-60: 15rem;
    --spacing-64: 16rem;
    --spacing-72: 18rem;
    --spacing-80: 20rem;
    --spacing-96: 24rem;

    /* border radius */
    --border-radius-lg: 16px;
    --border-radius-md: 8px;
    --border-radius-sm: 4px;

    /* z index */
    --z-index-base: 0;
    --z-index-1: 10;
    --z-index-2: 20;
    --z-index-3: 30;
    --z-index-4: 40;
    --z-index-5: 50;
    --z-index-6: 50;
  }
`

export const themeObject = {
  colors: {
    coral: {
      50: '#fed1c2',
      100: '#fdb9a3',
      200: '#fda285',
      300: '#fc8b66',
      400: '#ca6f52',
      500: '#97533d',
      600: '#7e4633'
    },
    purple: {
      300: '#864df7',
      500: '#502e94'
    },
    blue: {
      300: '#ccc8fa'
    },
    grey: {
      600: '#696e80'
    },
    black: '#170c2e',
    white: '#fff'
  },
  spacing: {
    4: '1rem',
    8: '2rem',
    12: '3rem',
    20: '5rem',
    36: '9rem',
    48: '12rem'
  },
  borderRadius: {
    lg: '16px',
    md: '8px',
    sm: '4px'
  }
}
