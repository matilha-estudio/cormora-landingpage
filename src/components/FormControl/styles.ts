import styled, { css } from 'styled-components'
import media from 'styled-media-query'

export const FormControl = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  position: relative;
`

export const Label = styled.label`
  line-height: var(--line-height-xxl);
  font-size: var(--font-size-sm);
  color: var(--colors-grey-600);
  font-weight: var(--font-weight-semi-bold);

  ${media.greaterThan('medium')`
    font-size: var(--font-size-md);
  `}
`

const TextArea = css`
  height: 128px;
  resize: none;
  font-family: 'Raleway', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
    Oxygen;

  ${media.greaterThan('medium')`
    height: 258px;
  `}
`

interface InputProps {
  as?: React.ReactNode | string
}

export const Input = styled.input<InputProps>`
  height: var(--spacing-12);
  border-radius: var(--border-radius-md);
  outline: none;
  padding: var(--spacing-4);
  border: 1px solid var(--colors-grey-500);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
  color: var(--colors-black);

  &[aria-invalid='true'] {
    border: 1px solid var(--colors-error-300);
  }

  &:focus {
    border: 1px solid var(--colors-purple-300);
  }

  &::placeholder {
    font-size: var(--font-size-xs);
    line-height: var(--line-height-lg);
    color: var(--colors-grey-500);
  }

  ${(props) => props.as === 'textarea' && TextArea}
`
export const ErrorMessage = styled.small`
  padding-left: var(--spacing-4);
  font-size: var(--font-size-xs);
  color: var(--colors-error-300);
  font-weight: var(--font-weight-semi-bold);

  &::first-letter {
    text-transform: uppercase;
  }
`
