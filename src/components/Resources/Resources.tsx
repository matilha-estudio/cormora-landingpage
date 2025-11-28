import { useRouter } from 'next/router'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import { resourcesInfo } from './resourcesInfo'
import ResourceCard from 'components/ResourceCard'
import Carousel from 'components/Carousel'
import Container from 'components/Container'
import Button from 'components/Button'
import ForwardArrow from './assets/forward-arrow.svg'

import * as S from './styles'

const Resources = () => {
  const router = useRouter()

  return (
    <S.Wrapper>
      <Container id="resources">
        <S.Title>Recursos do Cormora</S.Title>
        <Carousel>
          {resourcesInfo.map(({ title, description, Icon }) => (
            <ResourceCard key={title} icon={<Icon />}>
              <h4>{title}</h4>
              <p>{description}</p>
            </ResourceCard>
          ))}
        </Carousel>
        {/* TEMPORARY: Coming soon implementation */}
        <Button
          label="Solicitar cadastro"
          mt="var(--spacing-16)"
          ml="auto"
          mr="auto"
          onClick={() => router.push('/cadastro')}
          icon={<ForwardArrow />}
          comingSoon
        />
        {/* ORIGINAL CODE - Uncomment when re-enabling:
        <Button
          label="Solicitar cadastro"
          mt="var(--spacing-16)"
          ml="auto"
          mr="auto"
          onClick={() => router.push('/cadastro')}
          icon={<ForwardArrow />}
        />
        */}
      </Container>
    </S.Wrapper>
  )
}

export default Resources
