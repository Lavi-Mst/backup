import type { InputHTMLAttributes } from 'react'

export interface InputPropsI extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  startIcon?: string
  error?: string
  touched?: boolean
  trimStart?: boolean
  trimEnd?: boolean
  trim?: boolean
  Required?: boolean
  inputStartIcon?: React.ReactNode
  filterType?: string | number
}
