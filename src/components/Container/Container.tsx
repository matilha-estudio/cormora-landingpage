import React from 'react'

import * as S from './styles'

const Container = ({
  children,
  id
}: {
  children: React.ReactNode
  id?: string
}) => (
  <S.Container id={id} className="container">
    {children}
  </S.Container>
)

export default Container
