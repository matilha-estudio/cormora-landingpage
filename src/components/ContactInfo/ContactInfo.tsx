import Container from '../Container'
import MailIcon from './assets/Mail.svg'
import ClockIcon from './assets/Clock.svg'
import ContactPin from './assets/ContactPin.svg'
import HeartPin from './assets/HeartPin.svg'

import * as S from './styles'

const ContactInfo = () => (
  <S.Wrapper>
    <S.HeartPin>
      <HeartPin />
    </S.HeartPin>
    <S.ContactPin>
      <ContactPin />
    </S.ContactPin>
    <Container>
      <S.Title>Sugestões ou dúvidas? Fale com a gente! </S.Title>
      <S.ContactList>
        <S.ContactItem>
          <MailIcon />
          <S.ContactTitle>E-mail</S.ContactTitle>
          <S.ContactContent>contato@cormora.com.br</S.ContactContent>
        </S.ContactItem>
        <S.ContactItem>
          <ClockIcon />
          <S.ContactTitle>Horários</S.ContactTitle>
          <S.ContactContent>
            Segunda à sexta-feira das 9h às 18h
          </S.ContactContent>
        </S.ContactItem>
      </S.ContactList>
    </Container>
  </S.Wrapper>
)

export default ContactInfo
