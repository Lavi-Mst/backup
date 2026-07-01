import FormProvider from '@/shared/ui/form/FormProvider'
import FormInput from '@/shared/ui/form/FormInput'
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
import type {
  FirstTimeChangePassForm,
  FirstTimeChangePassPayload,
} from '../types/auth.type'
import { ROUTES } from '@/routes/route.constant'

function RestPasswordForm({ isFirstTimeLogin }: { isFirstTimeLogin: boolean }) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const token = useAppSelector((state) => state.auth?.data?.token)
  const searchParams = new URLSearchParams(location.search)
  const paramsToken = searchParams.get('token')

  const onSubmit = async (data: FirstTimeChangePassForm) => {
    if (isFirstTimeLogin && !token) return
    if (!isFirstTimeLogin && !paramsToken) return
    try {
      const payload: FirstTimeChangePassPayload = isFirstTimeLogin
        ? { newPassword: data?.confirm_password, token: token || '' }
        : { newPassword: data?.confirm_password, token: paramsToken }

      const action = isFirstTimeLogin
        ? firstTimeChangePassThunk(payload)
        : restPassThunk(payload)

      const res = await dispatch(action).unwrap()

      if (res?.statusCode === 200) {
        if (!isFirstTimeLogin) {
          navigate(ROUTES.LOGIN.path)
        }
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
            title={isFirstTimeLogin ? 'Change Password' : 'Create a new password'}
            subtitle="Enter your new password below"
            disabled={!isValid || isSubmitting}
            showBackBtn={true}
            backToLogin={() => {
              if (isFirstTimeLogin) {
                dispatch(clearAuthState())
              } else {
                navigate(ROUTES.LOGIN.path)
              }
            }}
          >
            <div className="relative">
              <FormInput
                name="password"
                trim={true}
                label="Password"
                type="password"
                maxLength={LENGTH_CONSTANT.LIMIT.MAX_PASSWORD}
                placeholder="Enter new password"
                startIcon={lockIcon}
                className="h-[33px]"
              />
              {password && <PasswordRequirements password={password} />}
            </div>

            <FormInput
              name="confirm_password"
              label={isFirstTimeLogin ? 'New Password' : 'Confirm Password'}
              type="password"
              trim={true}
              maxLength={LENGTH_CONSTANT.LIMIT.MAX_PASSWORD}
              placeholder="Re-enter new password"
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
