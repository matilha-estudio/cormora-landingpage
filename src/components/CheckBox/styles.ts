import styled from 'styled-components'

export const Input = styled.input`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`

export const CheckMark = styled.span`
  position: absolute;
  left: 0;
  bottom: -2px;
  height: 20px;
  width: 20px;
  background-color: var(--colors-white);
  border: 1px solid var(--colors-grey-500);
  border-radius: var(--border-radius-sm);

  &:after {
    content: '';
    position: absolute;
    display: none;
  }
`

export const Label = styled.label`
  display: block;
  position: relative;
  padding-left: var(--spacing-7);
  cursor: pointer;
  font-size: var(--font-size-sm);
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
  color: var(--colors-black);
  font-weight: var(--font-weight-semi-bold);

  &:hover input ~ ${CheckMark} {
    background-color: var(--colors-grey-300);
  }

  input:focus ~ ${CheckMark} {
    background-color: var(--colors-grey-300);
  }

  & input:checked ~ ${CheckMark} {
    background-color: var(--colors-purple-300);
    border: 0;
  }

  & input:checked ~ ${CheckMark}:after {
    display: block;
  }

  & ${CheckMark}:after {
    left: 7.5px;
    top: 5px;
    width: 3px;
    height: 6px;
    border: solid var(--colors-purple-50);
    border-width: 0 2px 2px 0;
    -webkit-transform: rotate(45deg);
    -ms-transform: rotate(45deg);
    transform: rotate(45deg);
  }
`

export const ErrorMessage = styled.div`
  padding-top: var(--spacing-2);
  padding-left: var(--spacing-8);
  font-size: var(--font-size-xs);
  color: var(--colors-error-300);
  font-weight: var(--font-weight-semi-bold);
`
