import styled from 'styled-components'
import media from 'styled-media-query'

export const Wrapper = styled.div`
  .container {
    padding: var(--spacing-10) var(--spacing-10) var(--spacing-10)
      var(--spacing-10);
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4);
  }
`
export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
  z-index: var(--z-index-3);

  ${media.greaterThan('medium')`
    max-width: 470px;
    width: 100%;
    margin: 0 auto;
    background: var(--colors-white);
    padding: var(--spacing-12);
    border-radius: var(--border-radius-lg);
  `}
`

export const CompanyForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
  animation: fadeIn 0.4s;

  @keyframes fadeIn {
    0% {
      max-height: 0;
      transform: translateY(calc(var(--spacing-20) * -1));
      opacity: 0;
    }
    100% {
      max-height: 200px;
      transform: translateY(0);
      opacity: 1;
    }
  }
`

export const SuccessMessage = styled.span`
  width: 100%;
  font-weight: var(--font-weight-semi-bold);
  font-size: var(--font-size-lg);
  text-align: center;
  color: var(--colors-success-300);
`

export const ErrorMessage = styled.span`
  width: 100%;
  font-weight: var(--font-weight-semi-bold);
  font-size: var(--font-size-lg);
  color: var(--colors-error-300);
  text-align: center;

  &::first-letter {
    text-transform: uppercase;
  }
`
