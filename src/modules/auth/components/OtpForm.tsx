import FormProvider from '@/shared/ui/form/FormProvider'
import AuthForm from './AuthFormLayout'
import { rightPhoto } from '@/assets'
import { useEffect, useRef } from 'react'
import { otpSchema } from '../validation/authSchema'
import { yupResolver } from '@hookform/resolvers/yup'
import { useAppDispatch, useAppSelector } from '@/shared/hooks/hook'
import { clearAuthState, setAuthStep } from '../features/auth.slice'
import { otpThunk, restOtpThunk } from '../features/auth.thunk'
import { useOtpTimer } from '@/shared/hooks/useOtpTimer'
import { useNavigate } from 'react-router-dom'
import type { OtpPayload } from '@/shared/types/globalAuth.type'
import { ROUTES } from '@/routes/route.constant'
const OtpForm = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { authToken: token } = useAppSelector((state) => state?.auth)

  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const { timer, isRunning, start } = useOtpTimer(60)

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  const onSubmit = async (data: OtpPayload) => {
    if (!token) return
    const payload = {
      ...data,
      token,
    }
    const res = await dispatch(otpThunk(payload)).unwrap()

    if (res?.statusCode == 200) {
      if (res?.data?.user?.isFirstLogin) {
        dispatch(setAuthStep('firstTimeChangePass'))
      } else {
        navigate(ROUTES.DASHBOARD.path)
      }
    }
  }
  const handleResendOtp = () => {
    if (!token) return
    start()
    inputRefs.current[0]?.focus()
    dispatch(restOtpThunk({ token }))
  }

  return (
    <FormProvider
      onSubmit={onSubmit}
      options={{
        resolver: yupResolver(otpSchema),
      }}
    >
      {(methods) => {
        const { setValue, getValues, handleSubmit, formState } = methods
        const { errors, touchedFields } = formState
        const { isValid, isSubmitting } = methods.formState

        const otpValue = getValues('otp') || ''

        return (
          <AuthForm
            buttonText="Submit"
            rightPhoto={rightPhoto}
            title="OTP"
            showBackBtn={true}
            subtitle="OTP has been sent successfully on your email"
            disabled={!isValid || isSubmitting}
            backToLogin={() => dispatch(clearAuthState())}
          >
            <div className="flex gap-[5px] justify-center">
              {Array.from({ length: 6 }).map((_, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength={1}
                  value={otpValue[index] || ''}
                  className="w-[47px] h-[47px] rounded-[6px] border text-center text-xl"
                  inputMode="numeric"
                  ref={(el) => {
                    inputRefs.current[index] = el
                  }}
                  onChange={(e) => {
                    const value = e.target.value

                    if (!/^[0-9]?$/.test(value)) return

                    const newOtp =
                      otpValue.substring(0, index) + value + otpValue.substring(index + 1)

                    setValue('otp', newOtp, { shouldValidate: true })

                    if (value && index < 5) {
                      inputRefs.current[index + 1]?.focus()
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !otpValue[index] && index > 0) {
                      inputRefs.current[index - 1]?.focus()
                    }

                    if (e.key === 'Enter') {
                      e.preventDefault()

                      if (otpValue.length === 6) {
                        handleSubmit(onSubmit)()
                      }
                    }
                  }}
                  onPaste={(e) => {
                    e.preventDefault()

                    const pasteData = e.clipboardData
                      .getData('text')
                      .replace(/\D/g, '')
                      .slice(0, 6)

                    if (pasteData.length === 6) {
                      setValue('otp', pasteData, {
                        shouldValidate: true,
                      })
                      inputRefs.current[5]?.focus()
                    }
                  }}
                />
              ))}
            </div>
            {touchedFields.otp && errors.otp && (
              <p className="text-red-500 text-sm text-center">
                {errors.otp.message as string}
              </p>
            )}

            {/* Resend */}
            <div className="text-center mt-4">
              <span
                className={`text-gray-500 ${
                  isRunning
                    ? 'cursor-not-allowed'
                    : 'cursor-pointer text-primary font-semibold'
                }`}
                onClick={!isRunning ? () => handleResendOtp() : undefined}
              >
                Resend OTP
                {isRunning && (
                  <span className="ml-1">
                    in{' '}
                    <span className="text-primary font-semibold">
                      00:{timer.toString().padStart(2, '0')}
                    </span>
                  </span>
                )}
              </span>
            </div>
          </AuthForm>
        )
      }}
    </FormProvider>
  )
}

export default OtpForm
