import Footer from 'components/Footer'
import Header from 'components/Header'

import * as S from './styles'

interface LayoutProps {
  children: React.ReactNode
  theme?: 'dark' | 'light'
  backgroundColor?: string
}

const Layout = ({
  children,
  theme = 'dark',
  backgroundColor = 'var(--colors-white)'
}: LayoutProps) => (
  <S.Layout backgroundColor={backgroundColor}>
    <Header theme={theme} />
    <S.Main>{children}</S.Main>
    <Footer theme={theme} />
  </S.Layout>
)

export default Layout
