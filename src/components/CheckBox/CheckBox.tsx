import { InputHTMLAttributes, forwardRef } from 'react'

import * as S from './styles'

interface CheckBoxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string | React.ReactNode
  errorMessage?: string
  id: string
}

const CheckBox = forwardRef<HTMLInputElement, CheckBoxProps>(
  ({ label, errorMessage, id, required, ...rest }, ref) => {
    return (
      <div>
        <S.Label htmlFor={id}>
          {label}
          <S.Input
            ref={ref}
            type="checkbox"
            id={id}
            name={id}
            required={Boolean(required)}
            {...rest}
          />
          <S.CheckMark />
        </S.Label>
        {!!errorMessage && <S.ErrorMessage>{errorMessage}</S.ErrorMessage>}
      </div>
    )
  }
)

CheckBox.displayName = 'FormControl'

export default CheckBox
