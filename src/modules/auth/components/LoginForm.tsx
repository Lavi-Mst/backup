import FormProvider from '@/shared/ui/form/FormProvider'
import FormInput from '@/shared/ui/form/FormInput'
import { yupResolver } from '@hookform/resolvers/yup'
import AuthForm from './AuthFormLayout'
import { rightPhoto } from '@/assets'
import { loginSchema } from '../validation/authSchema'
import { LENGTH_CONSTANT } from '@/shared/constants/length_constant'
import { useAppDispatch } from '@/shared/hooks/hook'
import { setAuthStep } from '../features/auth.slice'
import { loginThunk } from '../features/auth.thunk'
import type { LoginPayload } from '../types/auth.type'
import { ENV } from '@/shared/constants/env'

const LoginForm = () => {
  const dispatch = useAppDispatch()
  const onSubmit = async (data: LoginPayload) => {
    const payload = {
      ...data,
      agencyUsername: ENV.AGENCY_NAME,
    }
    const res = await dispatch(loginThunk(payload)).unwrap()
    if (res.statusCode == 200) {
      dispatch(setAuthStep('otp'))
    }
  }

  return (
    <FormProvider
      onSubmit={onSubmit}
      options={{
        resolver: yupResolver(loginSchema),
      }}
    >
      {(methods) => {
        const { isValid, isSubmitting } = methods.formState
        return (
          <AuthForm
            buttonText="Login"
            rightPhoto={rightPhoto}
            title="Sign In with Email"
            subtitle="Enter your email and password to access your account"
            disabled={!isValid || isSubmitting}
          >
            <FormInput
              name="username"
              trim={true}
              type="text"
              label="Email/Username"
              maxLength={LENGTH_CONSTANT.LIMIT.MAX_EMAIL}
              placeholder="Enter email or username"
              className="h-[33px]"
            />
            <FormInput
              name="password"
              label="Password"
              trim={true}
              type="password"
              maxLength={LENGTH_CONSTANT.LIMIT.MAX_PASSWORD}
              placeholder="Enter password"
              className="h-[33px]"
            />
            <p
              onClick={() => dispatch(setAuthStep('forgot'))}
              className="text-sm text-primary font-semibold cursor-pointer text-right m-0"
            >
              Forgot Password?
            </p>
          </AuthForm>
        )
      }}
    </FormProvider>
  )
}

export default LoginForm
