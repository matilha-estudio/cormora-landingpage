import styled from 'styled-components'

interface styleProps extends React.CSSProperties {
  '--mt'?: string
  '--ml'?: string
  '--mb'?: string
  '--mr'?: string
  '--width'?: string
  '--height'?: string
}

interface ButtonProps {
  style: styleProps
  small: boolean
  // TEMPORARY: Coming soon prop
  comingSoon?: boolean
}

export const StyledButton = styled.button<ButtonProps>`
  display: flex;
  align-items: center;
  justify-content: center;
  height: ${({ small }) => (small ? 'var(--spacing-11)' : 'var(--height)')};
  width: var(--width);
  border: 0;
  border-radius: var(--border-radius-md);
  /* TEMPORARY: Coming soon styles - remove when re-enabling */
  background: ${({ comingSoon }) =>
    comingSoon ? 'var(--colors-grey-200)' : 'var(--colors-coral-300)'};
  /* ORIGINAL: background: var(--colors-coral-300); */
  font-size: ${({ small }) =>
    small ? 'var(--font-size-sm)' : 'var(--font-size-md)'};
  font-weight: var(--font-weight-bold);
  /* TEMPORARY: Coming soon styles */
  color: ${({ comingSoon }) =>
    comingSoon ? 'var(--colors-grey-500)' : 'var(--colors-white)'};
  /* ORIGINAL: color: var(--colors-white); */
  margin: var(--mt) var(--ml) var(--mb) var(--mr);
  /* TEMPORARY: Coming soon styles */
  cursor: ${({ comingSoon }) => (comingSoon ? 'not-allowed' : 'pointer')};
  /* ORIGINAL: cursor: pointer; */
  position: relative;
  /* TEMPORARY: Coming soon styles */
  opacity: ${({ comingSoon }) => (comingSoon ? 0.7 : 1)};
  pointer-events: ${({ comingSoon }) => (comingSoon ? 'none' : 'auto')};

  &:hover {
    /* TEMPORARY: Coming soon styles */
    background: ${({ comingSoon }) =>
      comingSoon ? 'var(--colors-grey-200)' : 'var(--colors-coral-400)'};
    /* ORIGINAL: background: var(--colors-coral-400); */
    transition: background 0.3s ease-in;
  }

  &:disabled,
  &[disabled] {
    background: var(--colors-grey-200);
    color: var(--colors-grey-400);
    cursor: not-allowed;
    pointer-events: none;
  }

  svg {
    margin-left: var(--spacing-3);
  }
`

/* TEMPORARY: Coming soon badge - remove when re-enabling buttons */
export const ComingSoonBadge = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background: var(--colors-purple-300);
  color: var(--colors-white);
  font-size: var(--font-size-xxs);
  font-weight: var(--font-weight-bold);
  padding: 4px 8px;
  border-radius: var(--border-radius-sm);
  white-space: nowrap;
  box-shadow: 0 2px 8px rgba(134, 77, 247, 0.3);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  z-index: 1;
`
