import FormProvider from '@/shared/ui/form/FormProvider'
import FormInput from '@/shared/ui/form/FormInput'
import { yupResolver } from '@hookform/resolvers/yup'
import AuthForm from './AuthFormLayout'
import { rightPhoto } from '@/assets'
import { forgotPasswordSchema } from '../validation/authSchema'
import { LENGTH_CONSTANT } from '@/shared/constants/length_constant'
import { useAppDispatch } from '@/shared/hooks/hook'
import { clearAuthState } from '../features/auth.slice'
import { forgotPassThunk } from '../features/auth.thunk'
import { useState } from 'react'
import type { ForgotPassPayload } from '../types/auth.type'
import { ENV } from '@/shared/constants/env'

const ForgotPasswordForm = () => {
  const [isSuccess, setSuccess] = useState(false)
  const dispatch = useAppDispatch()
  const onSubmit = async (data: ForgotPassPayload) => {
    const payload = {
      ...data,
      agencyUsername: ENV.AGENCY_NAME,
    }
    const res = await dispatch(forgotPassThunk(payload)).unwrap()
    if (res.statusCode == 200) {
      setSuccess(true)
    }
  }

  return (
    <FormProvider
      onSubmit={onSubmit}
      options={{
        resolver: yupResolver(forgotPasswordSchema),
      }}
    >
      {(methods) => {
        const { isValid, isSubmitting } = methods.formState
        return (
          <AuthForm
            buttonText="Send reset link"
            rightPhoto={rightPhoto}
            title="Forgot Password?"
            subtitle="Enter your email address and we'll send you a link to reset your password."
            disabled={!isValid || isSubmitting}
            successTitle={'Password reset link sent'}
            successMessage="We've sent a password reset link to your email address"
            showBackBtn={true}
            isSuccess={isSuccess}
            backToLogin={() => dispatch(clearAuthState())}
          >
            <FormInput
              name="email"
              label="Email"
              trim={true}
              maxLength={LENGTH_CONSTANT.LIMIT.MAX_EMAIL}
              placeholder="you@example.com"
              className="h-[33px]"
            />
          </AuthForm>
        )
      }}
    </FormProvider>
  )
}

export default ForgotPasswordForm
