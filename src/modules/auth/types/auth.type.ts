import type { OtpResponseI } from '@/shared/types/globalAuth.type'

export type AuthStep = 'login' | 'forgot' | 'otp' | 'firstTimeChangePass'
export interface AuthStateI {
  data: OtpResponseI | null
  loading: boolean
  authToken: string | null
  error: string | null
  authStep: AuthStep
}

export interface LoginResponseI {
  token: string
}

export interface ChangePasswordI {
  currentPassword: string
  newPassword: string
}

export interface RefreshAccessTokenI {
  token: string
  refreshToken: string
}

export type RefreshAccessTokenPayload = {
  refreshToken: string
}
export type LoginPayload = {
  username: string
  password: string
  agencyUsername?: string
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

export type ResentOtpPayload = {
  token: string
}
export type FirstTimeChangePassPayload = {
  newPassword: string
  token: string | null
}
export type ForgotPassPayload = {
  email: string
  agencyUsername?: string
}
