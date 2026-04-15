export interface LoginResponse {
  token: string
}
export interface OtpResponse {
  user: {
    id: string
    firstLogin: boolean
    role: string
  }
  token: string
  refreshToken: string
}

export interface LoginPayload {
  email: string
  password: string
}
export interface OtpPayload {
  otp: string
  token?: string
}
export interface ResentOtpPayload {
  token: string
}
export interface firstTimeChangePassPayload {
  newPassword: string
  token: string | null
}
export interface forgotPassPayload {
  email: string
}
