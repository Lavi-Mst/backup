import { ENV } from '@/shared/constants/env'

const portal = 'superAdminUserAuth'
const base = `${portal}/api/${ENV.API_VERSION}`

export const AUTH_API = {
  LOGIN: `${base}/superAdminUserLogin`,
  OTP: `${base}/superAdminVerifyOtp`,
  RESEND_OTP: `${base}/superAdminUserResendOtp`,
  FIRST_TIME_CHANGE_PASS: `${base}/superAdminUserChangePasswordFirstLogin`,
  RESET_PASSWORD: `${base}/superAdminUserForgotPassword`,
  FORGOT_PASSWORD: `${base}/superAdminUserForgotPasswordRequest`,
} as const
