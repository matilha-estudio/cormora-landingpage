import { useViewportScroll, useTransform, useMotionValue } from 'framer-motion'

import Container from 'components/Container'
import * as S from './styles'
import Image from 'next/image'

const useViewportScrollForwards = () => {
  const { scrollYProgress } = useViewportScroll()
  const value = useMotionValue(0)

  scrollYProgress.onChange((v) => {
    if (v) {
      value.set(v)
    }
  })
  return [value]
}

const AnimatedBackground = () => {
  const [value] = useViewportScrollForwards()

  const clipPath = useTransform(value, (v) => {
    if (v > 0.95) {
      return `circle(${v * 150}% at 80% 80%)`
    }

    return `circle(${v * (v * 125)}% at 75% 75%)`
  })

  return (
    <S.AnimatedBackground
      style={{
        clipPath
      }}
    >
      <Container>
        <S.Content>
          <S.CardContainer>
            <S.Card>
              <S.CardTitle isWhite>Orçamentos personalizados</S.CardTitle>
              <S.CardDescription isWhite>
                O Cormora foi feito para planejar viagens especiais para seus
                clientes. Além dos serviços organizados por dia, é possível
                adicionar fotos, mapas e muito mais! Tudo para que a experiência
                maravilhosa de viajar comece já no momento da proposta.
              </S.CardDescription>
            </S.Card>
            <S.Card>
              <S.CardTitle isWhite>Várias opções? Sem problemas!</S.CardTitle>
              <S.CardDescription isWhite>
                Envie o orçamento apenas uma vez com todas as opções de proposta
                organizadas para seu cliente comparar e escolher a que gostar
                mais!
              </S.CardDescription>
            </S.Card>
            <S.Card>
              <S.CardTitle isWhite>Encanto no primeiro clique!</S.CardTitle>
              <S.CardDescription isWhite>
                Você pode enviar o orçamento aos clientes em um formato pensado
                especialmente para eles. Um roteiro de viagem incrível merece
                uma página encatadora com todas as informações acessíveis a
                qualquer momento!
              </S.CardDescription>
            </S.Card>
          </S.CardContainer>
          <picture className="image-timeline">
            <source srcSet="/img/timeline_orcamento.webp" />
            <Image
              src="/img/timeline_orcamento.jpg"
              alt=""
              layout="fill"
              objectFit="cover"
              loading="lazy"
            />
          </picture>
        </S.Content>
      </Container>
      <S.DoublePin>
        <source srcSet="/img/pins/desktop/resume-double.webp" />
        <source srcSet="/img/pins/desktop/resume-double.png" />
        <img
          src="/img/pins/desktop/resume-double.png"
          alt=""
          width={559}
          height={660}
          loading="lazy"
        />
      </S.DoublePin>
    </S.AnimatedBackground>
  )
}

export default AnimatedBackground
