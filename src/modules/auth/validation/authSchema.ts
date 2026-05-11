import { LENGTH_CONSTANT } from '@/shared/constants/length_constant'
import * as yup from 'yup'

export const loginSchema = yup.object({
  username: yup.string().required(),
  password: yup.string().required('Password is required'),
})

export const passwordSchema = yup.object({
  password: yup.string().required('Password is required'),
  confirm_password: yup
    .string()
    .required('Confirm Password is required')
    .min(
      LENGTH_CONSTANT.LIMIT.MIN_PASSWORD,
      'ConfirmPassword must be at least 16 characters',
    )
    .oneOf([yup.ref('password')], 'Confirm Passwords must match'),
})

export const forgotPasswordSchema = yup.object({
  email: yup.string().required().email(),
})
export const otpSchema = yup.object({
  otp: yup.string().required('otp is required').min(6),
})
