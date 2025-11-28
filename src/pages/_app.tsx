import type { AppProps } from 'next/app'
import { ThemeProvider } from 'styled-components'
import Head from 'next/head'
import GlobalStyles from 'styles/global'
import { themeObject } from 'styles/theme'

declare global {
  interface Window {
    gtag: (
      config: string,
      id: string,
      { page_path }: { page_path: URL }
    ) => void
  }
}

function App({ Component, pageProps }: AppProps) {
  // const router = useRouter()

  // const handleRouteChange = (url: URL) => {
  //   window.gtag('config', 'G-5JSL28M877', {
  //     page_path: url
  //   })
  // }

  // useEffect(() => {
  //   router.events.on('routeChangeComplete', handleRouteChange)
  //   return () => {
  //     router.events.off('routeChangeComplete', handleRouteChange)
  //   }
  // }, [router.events])

  return (
    <ThemeProvider theme={themeObject}>
      <Head>
        <title>Cormora</title>
        <meta
          name="description"
          content="Cormora é a solução para criaçao de orçamentos e gerenciamento de atendimentos no setor de turismo."
        />
      </Head>
      <GlobalStyles />
      <Component {...pageProps} />
    </ThemeProvider>
  )
}

export default App
