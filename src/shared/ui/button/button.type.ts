import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonPropsI extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ButtonSize
  isLoading?: boolean
  fullWidth?: boolean
  icon?: ReactNode
  btnStyle?: 'Primary' | 'Secondary' | 'Nav' | 'Filter'
  iconPosition?: 'left' | 'right'
  iconOnly?: boolean
  iconClassName?: string
  buttonText?: string
  isActive?: boolean
  radius?: 'default' | 'pill'
  hideTextOnMobile?: boolean
}
