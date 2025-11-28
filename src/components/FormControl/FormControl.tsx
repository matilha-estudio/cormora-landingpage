import { forwardRef, InputHTMLAttributes } from 'react'

import * as S from './styles'

interface FormControlProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  errorMessage?: string
  id: string
  as?: React.ElementType
  mask?: string
}

const FormControl = forwardRef<HTMLInputElement, FormControlProps>(
  ({ label, errorMessage, id, as, ...rest }, ref) => {
    return (
      <S.FormControl id={`${id}-group`}>
        {!!label && (
          <S.Label htmlFor={id} data-testid="input-label">
            {label}
          </S.Label>
        )}
        <S.Input
          id={id}
          ref={ref}
          aria-invalid={errorMessage ? 'true' : 'false'}
          aria-describedby={errorMessage ? `${id}-error` : undefined}
          as={as || 'input'}
          {...rest}
        />
        {!!errorMessage && (
          <S.ErrorMessage id={`${id}-error`} data-testid="error-message">
            {errorMessage}
          </S.ErrorMessage>
        )}
      </S.FormControl>
    )
  }
)

FormControl.displayName = 'FormControl'

export default FormControl
