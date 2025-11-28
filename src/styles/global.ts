import { createGlobalStyle } from 'styled-components'
import { theme } from './theme'

const GlobalStyles = createGlobalStyle`
  ${theme}

  @font-face {
    font-family: 'CormoraIcons';
    src: url('/fonts/CormoraIcons.eot?5hcg6q');
    src: url('/fonts/CormoraIcons.eot?5hcg6q#iefix') format('embedded-opentype'),
      url('/fonts/CormoraIcons.ttf?5hcg6q') format('truetype'),
      url('/fonts/CormoraIcons.woff?5hcg6q') format('woff'),
      url('/fonts/CormoraIcons.svg?5hcg6q#CormoraIcons') format('svg');
    font-weight: normal;
    font-style: normal;
    font-display: block;
  }

  [class^='icon-'],
  [class*=' icon-'] {
    /* use !important to prevent issues with browser extensions that change fonts */
    font-family: 'CormoraIcons' !important;
    speak: never;
    font-style: normal;
    font-weight: normal;
    font-variant: normal;
    text-transform: none;
    line-height: 1;

    /* Better Font Rendering =========== */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  .icon-check:before {
    content: '\\e919';
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  a {
    text-decoration: none;
    color: inherit;

    &:hover {
      text-decoration: none;
    }
  }

  @font-face {
    font-family: 'Raleway';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: local(''),
        url('../fonts/raleway-v19-latin-regular.woff2') format('woff2');
  }

  @font-face {
    font-family: 'Raleway';
    font-style: normal;
    font-weight: 600;
    font-display: swap;
    src: local(''),
        url('../fonts/raleway-v19-latin-600.woff2') format('woff2');
  }

  @font-face {
    font-family: 'Raleway';
    font-style: normal;
    font-weight: 800;
    font-display: swap;
    src: local(''),
        url('../fonts/raleway-v19-latin-800.woff2') format('woff2');
  }

  html,
  body,
  #__next {
    scroll-behavior: smooth;
    min-height: 100vh;
    font-family: 'Raleway', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
    Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  }

  @keyframes float-top-left {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(20px, 20px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-top-left-soft {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-top-right-soft {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-x-soft {
    0% {
      transform: translateX(0);
    }
    50% {
      transform: translateX(10px);
    }
    100% {
      transform: translateX(0);
    }
  }

  @keyframes float-y-soft {
    0% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(10px);
    }
    100% {
      transform: translateY(0);
    }
  }

  @keyframes float-y-soft-reverse {
    0% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
    100% {
      transform: translateY(0);
    }
  }

  @keyframes float-xy-soft {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-reverse {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-reverse {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-2 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-3 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-4 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-5 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-6 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-7 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-8 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-9 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-10 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-11 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-12 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-13 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-14 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-15 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-16 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-17 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-18 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-19 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-20 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-21 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-22 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-23 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-24 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-25 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-26 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-27 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-28 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-29 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-30 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-31 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-32 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-33 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-34 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-35 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-36 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-37 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-38 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-39 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-40 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-41 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-42 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-43 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-44 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-45 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-46 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-47 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-48 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-49 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-50 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-51 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-52 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-53 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-54 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-55 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-56 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-57 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-58 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-59 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-60 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-61 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-62 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-63 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-64 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-65 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-66 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-67 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-68 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-69 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-70 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-71 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-72 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-73 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-74 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-75 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-76 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-77 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-78 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-79 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-80 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-81 {
    0% {
      transform: translate3d(0, 0,0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-82 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-83 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-84 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-85 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-86 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-87 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-88 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-89 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-90 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-91 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-92 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-93 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-94 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-95 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-96 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-97 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-98 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, -10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-99 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes float-xy-soft-mixed-100 {
    0% {
      transform: translate3d(0, 0, 0);
    }
    50% {
      transform: translate3d(-10px, 10px, 0);
    }
    100% {
      transform: translate3d(0, 0, 0);
    }
  }

  img[title]:hover::after {
    content: attr(title) !important;
    position: absolute !important;
    bottom: 100% !important;
    left: 50% !important;
    transform: translateX(-50%) !important;
    background: #8F95AB !important;
    color: white !important;
    padding: 8px 12px !important;
    border-radius: 8px !important;
    font-size: 12px !important;
    font-family: Raleway !important;
    font-weight: 400 !important;
    line-height: 16px !important;
    white-space: nowrap !important;
    z-index: 1000 !important;
    margin-bottom: 8px !important;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15) !important;
    pointer-events: none !important;
    display: block !important;
  }

  img[title]:hover::before {
    content: '' !important;
    position: absolute !important;
    bottom: 100% !important;
    left: 50% !important;
    transform: translateX(-50%) !important;
    border: 6px solid transparent !important;
    border-top-color: #8F95AB !important;
    margin-bottom: 2px !important;
    z-index: 1000 !important;
    pointer-events: none !important;
    display: block !important;
  }

  .InfoTip[title]:hover::after,
  img[title]:hover::after {
    content: attr(title) !important;
    position: absolute !important;
    bottom: 100% !important;
    left: 50% !important;
    transform: translateX(-50%) !important;
    background: #8F95AB !important;
    color: white !important;
    padding: 8px 12px !important;
    border-radius: 8px !important;
    font-size: 12px !important;
    font-family: Raleway !important;
    font-weight: 400 !important;
    line-height: 16px !important;
    white-space: nowrap !important;
    z-index: 1000 !important;
    margin-bottom: 8px !important;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15) !important;
    pointer-events: none !important;
    display: block !important;
  }

  .InfoTip[title]:hover::before,
  img[title]:hover::before {
    content: '' !important;
    position: absolute !important;
    bottom: 100% !important;
    left: 50% !important;
    transform: translateX(-50%) !important;
    border: 6px solid transparent !important;
    border-top-color: #8F95AB !important;
    margin-bottom: 2px !important;
    z-index: 1000 !important;
    pointer-events: none !important;
    display: block !important;
  }
`

export default GlobalStyles
