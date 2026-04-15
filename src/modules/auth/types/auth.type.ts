import type { OtpResponse } from '@/shared/types/auth.type'

export type AuthStep = 'login' | 'forgot' | 'otp' | 'firstTimeChangePass'
export interface AuthStateI {
  data: OtpResponse | null
  loading: boolean
  authToken: string | null
  error: string | null
  authStep: AuthStep
}

export interface AuthFormPropsI {
  title?: string
  subtitle?: string
  successTitle?: string | null
  successMessage?: string | null
  buttonText: string
  isSuccess?: boolean
  onClick?: () => void
  showBackBtn?: boolean
  children?: React.ReactNode
  backToLogin?: () => void
  rightPhoto?: string
  disabled?: boolean
}

export type FirstTimeChangePassForm = {
  password: string
  confirm_password: string
}
