import { LENGTH_CONSTANT } from '@/shared/constants/length_constant'
import * as yup from 'yup'

export const loginSchema = yup.object({
  email: yup.string().required().email(),
  password: yup
    .string()
    .required('Password is required')
    .min(LENGTH_CONSTANT.LIMIT.MIN_PASSWORD, 'Password must be at least 16 characters'),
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
