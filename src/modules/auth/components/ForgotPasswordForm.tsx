import FormProvider from '@/shared/ui/form_/FormProvider'
import FormInput from '@/shared/ui/form_/FormInput'
import { yupResolver } from '@hookform/resolvers/yup'
import AuthForm from './AuthFormLayout'
import { emailIcon, rightPhoto } from '@/assets'
import { forgotPasswordSchema } from '../validation/authSchema'
import { LENGTH_CONSTANT } from '@/shared/constants/length_constant'
import { useAppDispatch } from '@/shared/hooks/hook'
import { clearAuthState } from '../features/auth.slice'
import { forgotPassThunk } from '../features/auth.thunk'
import { useState } from 'react'
import type { forgotPassPayload } from '@/shared/types/auth.type'

const ForgotPasswordForm = () => {
  const [isSuccess, setSuccess] = useState(false)
  const dispatch = useAppDispatch()
  const onSubmit = async (data: forgotPassPayload) => {
    const res = await dispatch(forgotPassThunk(data)).unwrap()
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
            buttonText="Send Link"
            rightPhoto={rightPhoto}
            title="Forgot Password?"
            subtitle="Recover your account access"
            disabled={!isValid || isSubmitting}
            successTitle={'Reset Link Sent'}
            successMessage="If an account with this email exists, a password reset link has been sent."
            showBackBtn={true}
            isSuccess={isSuccess}
            backToLogin={() => dispatch(clearAuthState())}
          >
            <FormInput
              name="email"
              label="Email"
              maxLength={LENGTH_CONSTANT.LIMIT.MAX_EMAIL}
              placeholder="Enter email"
              startIcon={emailIcon}
              className="h-[33px]"
            />
          </AuthForm>
        )
      }}
    </FormProvider>
  )
}

export default ForgotPasswordForm
