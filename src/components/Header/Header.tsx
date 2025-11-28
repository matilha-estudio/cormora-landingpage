import Link from 'next/link'

import Container from 'components/Container'
import Logo from './assets/logo.svg'
// import ForwardArrow from './assets/forward-arrow.svg'

import * as S from './styles'

interface HeaderProps {
  theme: 'dark' | 'light'
}

const Header = ({ theme }: HeaderProps) => (
  <S.Wrapper theme={theme}>
    <Container>
      <S.NavBar>
        <input className="menu-btn" type="checkbox" id="menu-btn" />
        <label className="menu-icon" htmlFor="menu-btn">
          <span className="navicon" />
        </label>
        <Link href="/">
          <a id="logo">
            <Logo />
          </a>
        </Link>
        <S.Menu>
          <li>
            <Link href="/#resources">
              <a>Recursos</a>
            </Link>
          </li>
          <li>
            <Link href="/contato">
              <a>Contato</a>
            </Link>
          </li>
          <li>
            <Link
              href={
                process.env.ADMIN_URL ?? 'https://admin-staging.cormora.com.br/'
              }
            >
              <a>Entrar</a>
            </Link>
          </li>
          <li id="button">
            {/* TEMPORARY: Coming soon implementation */}
            <S.ComingSoonButtonWrapper>
              <Link href="cadastro">
                <a className="coming-soon-link">Solicitar cadastro</a>
              </Link>
              <S.ComingSoonText>Em breve</S.ComingSoonText>
            </S.ComingSoonButtonWrapper>
            {/* ORIGINAL CODE - Uncomment when re-enabling:
            <Link href="cadastro">
              <a>
                Solicitar cadastro
                <ForwardArrow />
              </a>
            </Link>
            */}
          </li>
        </S.Menu>
      </S.NavBar>
    </Container>
  </S.Wrapper>
)

export default Header
