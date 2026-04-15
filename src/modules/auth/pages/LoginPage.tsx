import { useAppSelector } from '@/shared/hooks/hook'
import LoginForm from '../components/LoginForm'
import OtpForm from '../components/OtpForm'
import ForgotPasswordForm from '../components/ForgotPasswordForm'
import ChangePassword from '../components/ChangePassword'
import type { AuthStep } from '../types/auth.type'
import type { JSX } from 'react'

const authComponentMap: Record<AuthStep, JSX.Element> = {
  login: <LoginForm />,
  forgot: <ForgotPasswordForm />,
  otp: <OtpForm />,
  firstTimeChangePass: <ChangePassword />,
}

const LoginPage = () => {
  const { authStep } = useAppSelector((state) => state.auth)
  return authComponentMap[authStep] ?? <LoginForm />
}

export default LoginPage
