import { useRouter } from 'next/router'

import Container from 'components/Container'
import Button from 'components/Button'

import ForwardArrow from './assets/forward-arrow.svg'

import * as S from './styles'

const ResumeFooter = () => {
  const router = useRouter()

  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    event.preventDefault()
    router.push('/cadastro')
  }

  return (
    <S.Footer>
      <Container>
        <h4>Tudo pronto para o embarque?</h4>
        {/* TEMPORARY: Coming soon implementation */}
        <Button
          mt="24px"
          onClick={handleClick}
          label="Solicitar Cadastro"
          icon={<ForwardArrow />}
          comingSoon
        />
        {/* ORIGINAL CODE - Uncomment when re-enabling:
        <Button
          mt="24px"
          onClick={handleClick}
          label="Solicitar Cadastro"
          icon={<ForwardArrow />}
        />
        */}
      </Container>
    </S.Footer>
  )
}

export default ResumeFooter
