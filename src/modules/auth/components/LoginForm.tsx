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
import type { LoginPayload } from '@/shared/types/auth.type'
const LoginForm = () => {
  const dispatch = useAppDispatch()
  const onSubmit = async (data: LoginPayload) => {
    const res = await dispatch(loginThunk(data)).unwrap()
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
              name="email"
              label="Email/Username"
              maxLength={LENGTH_CONSTANT.LIMIT.MAX_EMAIL}
              placeholder="Enter Email/Username"
              className="h-[33px]"
            />
            <FormInput
              name="password"
              label="Password"
              type="password"
              maxLength={LENGTH_CONSTANT.LIMIT.MAX_PASSWORD}
              placeholder="Enter Password"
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
