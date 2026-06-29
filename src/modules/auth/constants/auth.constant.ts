import { ENV } from '@/shared/constants/env'

const portal = 'agencyUserAuth'
const base = `${portal}/api/${ENV.API_VERSION}`

export const AUTH_API = {
  LOGIN: `${base}/agencyUserLogin`,
  OTP: `${base}/agencyUserVerifyOtp`,
  RESEND_OTP: `${base}/agencyUserResendOtp`,
  RESET_PASS: `${base}/agencyUserForgotPassword`,
  FIRST_TIME_CHANGE_PASS: `${base}/agencyUserChangePasswordFirstLogin`,
  RESET_PASSWORD: `${base}/superAdminUserForgotPassword`,
  FORGOT_PASSWORD: `${base}/agencyUserForgotPasswordRequest`,
  CHANGE_PASSWORD: `${base}/agencyUserChangePassword`,
  REFRESH_TOKEN: `${base}/agencyUserRefreshAccessToken`,
  LOGOUT: `${base}/agencyUserLogout`,
} as const
