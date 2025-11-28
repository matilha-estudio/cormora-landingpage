import { ButtonHTMLAttributes } from 'react'

import * as S from './styles'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void
  label?: string
  mt?: string
  ml?: string
  mb?: string
  mr?: string
  width?: string
  height?: string
  small?: boolean
  icon?: React.ReactNode
  // TEMPORARY: Coming soon prop
  comingSoon?: boolean
}

const Button = ({
  onClick,
  label,
  mt,
  ml,
  mb,
  mr,
  width,
  height,
  icon,
  small = false,
  // TEMPORARY: Coming soon default
  comingSoon = false,
  disabled,
  ...rest
}: ButtonProps) => (
  <S.StyledButton
    // TEMPORARY: Block onClick when comingSoon is true
    onClick={comingSoon ? undefined : onClick}
    small={small}
    comingSoon={comingSoon}
    disabled={comingSoon || disabled}
    style={{
      '--mt': mt || '0px',
      '--ml': ml || '0px',
      '--mb': mb || '0px',
      '--mr': mr || '0px',
      '--width': width || '230px',
      '--height': height || '56px'
    }}
    {...rest}
  >
    {label}
    {/* TEMPORARY: Coming soon badge */}
    {comingSoon && <S.ComingSoonBadge>Em breve</S.ComingSoonBadge>}
    {/* ORIGINAL CODE: {!!icon && icon} */}
    {!!icon && !comingSoon && icon}
  </S.StyledButton>
)

export default Button
