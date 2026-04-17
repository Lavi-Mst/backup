import type { InputHTMLAttributes } from 'react'

export interface InputPropsI extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  startIcon?: string
  error?: string
  touched?: boolean
}
