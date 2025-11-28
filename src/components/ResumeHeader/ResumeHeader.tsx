import { useRouter } from 'next/router'
import Container from 'components/Container'

import * as S from './styles'

const ResumeHeader = () => {
  const router = useRouter()
  // TEMPORARY: Coming soon flag
  const comingSoon = true

  const handleSubscribe = () => {
    // TEMPORARY: Block navigation when comingSoon is true
    if (!comingSoon) {
      router.push('/cadastro')
    }
    // ORIGINAL CODE:
    // router.push('/cadastro')
  }

  return (
    <S.Header>
      <Container>
        <h2>Cormora é pensado por consultores e para consultores</h2>
        <p>E igual a você, nós adoramos organizar viagens!</p>

        <S.PlanCard>
          <S.PlanHeader>
            <S.PlanTitle>Plano Básico</S.PlanTitle>
            <S.PlanPrice>Grátis</S.PlanPrice>
          </S.PlanHeader>

          <S.PlanFeatures>
            <S.FeatureItem>Até 02 usuários</S.FeatureItem>
            <S.FeatureItem>Propostas Visuais encantadoras</S.FeatureItem>
          </S.PlanFeatures>

          <S.PlanActions>
            {/* TEMPORARY: Coming soon implementation */}
            <S.SubscribeButton
              onClick={comingSoon ? undefined : handleSubscribe}
              comingSoon
              disabled
            >
              Comece agora mesmo
              <i className="icon-forward-arrow" style={{ marginLeft: '5px' }} />
              <S.ComingSoonBadge>Em breve</S.ComingSoonBadge>
            </S.SubscribeButton>
            {/* ORIGINAL CODE - Uncomment when re-enabling:
            <S.SubscribeButton onClick={handleSubscribe}>
              Comece agora mesmo
              <i className="icon-forward-arrow" style={{ marginLeft: '5px' }} />
            </S.SubscribeButton>
            */}
            <S.FreeLabel>
              Grátis para sempre. Sem cartão de crédito.
            </S.FreeLabel>
          </S.PlanActions>

          <S.PlanBenefits>
            <S.BenefitItem>
              <S.CheckIcon className="icon-check" />
              <S.BenefitText>
                Funcionalidades essenciais
                <S.InfoTip src="/icons/Tip.svg" alt="Info" />
              </S.BenefitText>
            </S.BenefitItem>
            <S.BenefitItem>
              <S.CheckIcon className="icon-check" />
              <S.BenefitText>
                Orçamentos Visuais ilimitados
                <S.InfoTip src="/icons/Tip.svg" alt="Info" />
              </S.BenefitText>
            </S.BenefitItem>
            <S.BenefitItem>
              <S.CheckIcon className="icon-check" />
              <S.BenefitText>
                Visão Dia a dia dos roteiros personalizados (Day by Day)
                <S.InfoTip src="/icons/Tip.svg" alt="Info" />
              </S.BenefitText>
            </S.BenefitItem>
            <S.BenefitItem>
              <S.CheckIcon className="icon-check" />
              <S.BenefitText>
                Gestão de atendimentos por status
                <S.InfoTip src="/icons/Tip.svg" alt="Info" />
              </S.BenefitText>
            </S.BenefitItem>
            <S.BenefitItem>
              <S.CheckIcon className="icon-check" />
              <S.BenefitText>
                Cadastro de Clientes - Até 100 Clientes
                <S.InfoTip src="/icons/Tip.svg" alt="Info" />
              </S.BenefitText>
            </S.BenefitItem>
          </S.PlanBenefits>
        </S.PlanCard>
      </Container>
    </S.Header>
  )
}

export default ResumeHeader
