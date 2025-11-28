import * as S from './styles'
interface ResourceCardProps {
  children?: React.ReactNode
  icon?: React.ReactNode
}

const ResourceCard = ({ children, icon }: ResourceCardProps) => (
  <S.Card>
    <>
      {icon}
      {children}
    </>
  </S.Card>
)

export default ResourceCard
