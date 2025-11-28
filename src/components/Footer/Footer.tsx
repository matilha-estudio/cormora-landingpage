import Link from 'next/link'

import Container from 'components/Container'
import FacebookIcon from './assets/facebook-icon.svg'
import LinkedinIcon from './assets/linkedin-icon.svg'
import InstagramIcon from './assets/instagram-icon.svg'
import Logo from './assets/logo.svg'

import * as S from './styles'
import Image from 'next/image'

interface FooterProps {
  theme: 'dark' | 'light'
}

const Footer = ({ theme }: FooterProps) => {
  const isLightMode = theme === 'light'

  return (
    <S.Wrapper isLightMode={isLightMode}>
      <Container>
        <S.SocialIconsContainer>
          <Link href="/">
            <a>
              <S.Logo>
                <Logo />
              </S.Logo>
            </a>
          </Link>
          <FacebookIcon />
          <InstagramIcon />
          <LinkedinIcon />
        </S.SocialIconsContainer>
        <p>
          {new Date().getFullYear()} © Cormora. Todos os direitos reservados.
        </p>
        <S.CraftedBy>
          <a href="https://matilha.digital">
            <Image
              src="/img/logo-crafted-by.png"
              alt=""
              width={173}
              height={40}
              loading="lazy"
            />
          </a>
        </S.CraftedBy>
      </Container>
    </S.Wrapper>
  )
}

export default Footer
