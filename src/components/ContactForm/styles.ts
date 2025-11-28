import styled from 'styled-components'
import media from 'styled-media-query'

export const Wrapper = styled.div`
  padding-bottom: var(--spacing-6);

  .container {
    padding: var(--spacing-14) var(--spacing-10) 0 var(--spacing-10);
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4);
  }

  ${media.greaterThan('medium')`
    padding-bottom: var(--spacing-20);

    .container {
      max-width: 760px;
      padding: 0;
      padding-top: var(--spacing-26);
      margin: 0 auto;
    }
  `}
`

export const Title = styled.h4`
  color: var(--colors-black);
  font-size: var(--font-size-heading-6);
  line-height: var(--line-height-xl);

  ${media.greaterThan('medium')`
    text-align: center;
    font-size: var(--font-size-heading-5);
    line-height: var(--line-height-2xl);
  `}
`

export const Message = styled.p`
  padding-bottom: var(--spacing-2);
  font-weight: var(--font-weight-semi-bold);
  color: var(--colors-grey-600);
  font-size: var(--font-size-md);
  line-height: var(--line-height-xl);

  ${media.greaterThan('medium')`
    text-align: center;
    line-height: var(--line-height-2xl);
    font-size: var(--font-size-lg);
    padding-bottom: var(--spacing-6);
  `}
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);

  button {
    width: 100%;
  }

  ${media.greaterThan('medium')`
    button {
      align-self: flex-end;
      width: 140px;
      height: 40px;
      font-size: var(--font-size-sm);
    }
  `}
`

export const FormControlGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);

  ${media.greaterThan('medium')`
    flex-direction: row;
    width: 100%;
    gap: var(--spacing-4);
  `}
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
`
