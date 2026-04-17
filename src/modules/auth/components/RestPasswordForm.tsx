import FormProvider from '@/shared/ui/form_/FormProvider'
import FormInput from '@/shared/ui/form_/FormInput'
import { yupResolver } from '@hookform/resolvers/yup'
import AuthForm from './AuthFormLayout'
import { lockIcon, rightPhoto } from '@/assets'
import { passwordSchema } from '../validation/authSchema'
import { useLocation, useNavigate } from 'react-router-dom'
import PasswordRequirements from '@/shared/utils/passwordRequired/password-required'
import { LENGTH_CONSTANT } from '@/shared/constants/length_constant'
import { useAppDispatch, useAppSelector } from '@/shared/hooks/hook'
import { clearAuthState } from '../features/auth.slice'
import { firstTimeChangePassThunk, restPassThunk } from '../features/auth.thunk'
import type { firstTimeChangePassPayload } from '@/shared/types/auth.type'
import type { FirstTimeChangePassForm } from '../types/auth.type'

function RestPasswordForm({ isFirstTimeLogin }: { isFirstTimeLogin: boolean }) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const token = useAppSelector((state) => state.auth?.data?.token)
  const searchParams = new URLSearchParams(location.search)
  const paramsToken = searchParams.get('token')

  const onSubmit = async (data: FirstTimeChangePassForm) => {
    if (!token) return
    try {
      const payload: firstTimeChangePassPayload = isFirstTimeLogin
        ? { newPassword: data?.confirm_password, token }
        : { newPassword: data?.confirm_password, token: paramsToken }

      const action = isFirstTimeLogin
        ? firstTimeChangePassThunk(payload)
        : restPassThunk(payload)

      const res = await dispatch(action).unwrap()

      if (res?.statusCode === 200) {
        dispatch(clearAuthState())
      }
    } catch (error) {
      console.error('Password update failed:', error)
    }
  }

  return (
    <FormProvider
      onSubmit={onSubmit}
      options={{
        resolver: yupResolver(passwordSchema),
      }}
    >
      {(methods) => {
        const { isValid, isSubmitting } = methods.formState
        const password = methods.watch('password')
        return (
          <AuthForm
            buttonText={isFirstTimeLogin ? 'Change Password' : 'Reset Password'}
            rightPhoto={rightPhoto}
            title={isFirstTimeLogin ? 'Change Password' : 'Reset Password'}
            subtitle="Choose a new password to secure your account"
            disabled={!isValid || isSubmitting}
            showBackBtn={true}
            backToLogin={() => {
              if (isFirstTimeLogin) {
                dispatch(clearAuthState())
              } else {
                navigate('/login')
              }
            }}
          >
            <div className="relative">
              <FormInput
                name="password"
                label="Password"
                type="password"
                maxLength={LENGTH_CONSTANT.LIMIT.MAX_PASSWORD}
                placeholder="Enter password"
                startIcon={lockIcon}
                className="h-[33px]"
              />

              {password && <PasswordRequirements password={password} />}
            </div>

            <FormInput
              name="confirm_password"
              label={isFirstTimeLogin ? 'New Password' : 'Confirm Password'}
              type="password"
              maxLength={LENGTH_CONSTANT.LIMIT.MAX_PASSWORD}
              placeholder="Enter Confirm password"
              startIcon={lockIcon}
              className="h-[33px]"
            />
          </AuthForm>
        )
      }}
    </FormProvider>
  )
}

export default RestPasswordForm
