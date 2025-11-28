import { useViewportScroll, useTransform, useMotionValue } from 'framer-motion'
import { motion } from 'framer-motion'

import Container from 'components/Container'
import AnimatedBackground from './AnimatedBackground'

import * as S from './styles'

const useViewportScrollForwards = () => {
  const { scrollYProgress } = useViewportScroll()
  const value = useMotionValue(0)

  scrollYProgress.onChange((v) => {
    if (v > value.get()) {
      value.set(scrollYProgress.get())
    }
  })
  return [value]
}

const Resume = () => {
  const [value] = useViewportScrollForwards()

  // const height = useTransform(value, [0.48, 0.9], [200, 1500]) // OLD
  const height = useTransform(value, [0.48, 0.9], [800, 880])

  const timelineOpacityImage1 = useTransform(value, [0.4, 0.48], [0, 1])
  const timelineTranslateImage1 = useTransform(value, [0.4, 0.48], [-50, 0])

  const timelineOpacityImage2 = useTransform(value, [0.52, 0.58], [0, 1])
  const timelineTranslateImage2 = useTransform(value, [0.52, 0.58], [50, -0])

  return (
    <S.Resume>
      <S.PicturePurple>
        <source
          media="(min-width:768px)"
          srcSet="/img/pins/desktop/resume-header-orange.webp"
        />
        <source
          media="(min-width:768px)"
          srcSet="/img/pins/desktop/resume-header-orange.png"
        />
        <source srcSet="/img/pins/mobile/resume-header-purple.webp" />
        <source srcSet="/img/pins/mobile/resume-header-purple.png" />
        <img src="/img/pins/mobile/resume-header-purple.webp" alt="" />
      </S.PicturePurple>
      <Container>
        <S.Content>
          <S.CardContainer>
            <S.Card>
              <S.CardTitle>Orçamentos personalizados</S.CardTitle>
              <S.CardDescription>
                O Cormora foi feito para planejar viagens especiais para seus
                clientes. Além dos serviços organizados por dia, é possível
                adicionar fotos, mapas e muito mais! Tudo para que a experiência
                maravilhosa de viajar comece já no momento da proposta.
              </S.CardDescription>
            </S.Card>
            <S.Card className="card-timeline">
              <img src="/img/timeline_1.jpg" width="100%" loading="lazy" />
              <img src="/img/timeline_2.jpg" width="100%" loading="lazy" />
              <S.PictureOrange>
                <source srcSet="/img/pins/mobile/resume-orange.webp" />
                <source srcSet="/img/pins/mobile/resume-orange.png" />
                <img
                  src="/img/pins/mobile/resume-orange.png"
                  alt=""
                  loading="lazy"
                />
              </S.PictureOrange>
            </S.Card>
            <S.Card>
              <S.CardTitle>Várias opções? Sem problemas!</S.CardTitle>
              <S.CardDescription>
                Envie o orçamento apenas uma vez com todas as opções de proposta
                organizadas para seu cliente comparar e escolher a que gostar
                mais!
              </S.CardDescription>
            </S.Card>
            <S.Image src="/img/proposals.png" />
            <S.Card>
              <S.CardTitle>Encanto no primeiro clique!</S.CardTitle>
              <S.CardDescription>
                Você pode enviar o orçamento aos clientes em um formato pensado
                especialmente para eles. Um roteiro de viagem incrível merece
                uma página encatadora com todas as informações acessíveis a
                qualquer momento!
              </S.CardDescription>
              <S.PictureChampagne>
                <source srcSet="/img/pins/mobile/resume-champagne.webp" />
                <source srcSet="/img/pins/mobile/resume-champagne.png" />
                <img
                  src="/img/pins/mobile/resume-champagne.png"
                  alt=""
                  loading="lazy"
                />
              </S.PictureChampagne>
            </S.Card>
            <picture className="image-timeline">
              <source srcSet="/img/timeline_orcamento.webp" />
              <source srcSet="/img/timeline_orcamento.jpeg" />
              <S.Image
                src="/img/timeline_orcamento.jpeg"
                className="timeline-mobile"
                loading="lazy"
              />
            </picture>
          </S.CardContainer>
          <S.CardImage
            style={{
              height
            }}
          >
            <S.TimelineContent>
              <picture>
                <source
                  media="(min-width:768px)"
                  srcSet="/img/resume/timeline_1.webp"
                />
                <source
                  media="(min-width:768px)"
                  srcSet="/img/resume/timeline_1.jpg"
                />
                <motion.img
                  src="/img/timeline_1.jpg"
                  style={{
                    opacity: timelineOpacityImage1,
                    translateX: timelineTranslateImage1
                  }}
                  className="image-1"
                  loading="lazy"
                />
              </picture>
              <picture>
                <source
                  media="(min-width:768px)"
                  srcSet="/img/resume/timeline_2.webp"
                />
                <source
                  media="(min-width:768px)"
                  srcSet="/img/resume/timeline_2.jpg"
                />
                <motion.img
                  src="/img/timeline_2.jpg"
                  style={{
                    opacity: timelineOpacityImage2,
                    translateX: timelineTranslateImage2
                  }}
                  className="image-2"
                  loading="lazy"
                />
              </picture>
            </S.TimelineContent>
          </S.CardImage>
        </S.Content>
      </Container>
      <AnimatedBackground />
      <S.HeartPin>
        <source
          media="(min-width:768px)"
          srcSet="/img/pins/desktop/footer-orange.png"
        />
        <source
          media="(min-width:768px)"
          srcSet="/img/pins/desktop/footer-orange.png"
        />
        <source srcSet="/img/pins/mobile/footer-purple.webp" />
        <source srcSet="/img/pins/mobile/footer-purple.png" />
        <img src="/img/pins/desktop/footer-purple.png" alt="" loading="lazy" />
      </S.HeartPin>
    </S.Resume>
  )
}

export default Resume
