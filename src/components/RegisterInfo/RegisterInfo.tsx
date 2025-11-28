import Container from 'components/Container'
import HeartPin from './assets/HeartPin.svg'
import RegisterPin from './assets/RegisterPin.svg'

import * as S from './styles'

const RegisterInfo = () => (
  <S.Wrapper>
    <S.RegisterPin>
      <RegisterPin />
    </S.RegisterPin>
    <S.HeartPin>
      <HeartPin />
    </S.HeartPin>
    <Container>
      <S.Title>Solicitar cadastro</S.Title>
      <S.Description>
        Preencha o formulário abaixo com seus dados e você receberá
        antecipadamente um e-mail com instruções para definir sua senha e
        começar a usar o Cormora.
        <br />
        Cormora está em fase de testes e será liberado aos poucos.
      </S.Description>
    </Container>
  </S.Wrapper>
)

export default RegisterInfo
