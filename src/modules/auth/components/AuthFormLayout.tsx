import { ppsLogo, rightPhotoTablet } from '@/assets'
import type { AuthFormPropsI } from '../types/auth.type'
import Button from '@/shared/ui/button/Button'
import SuccessBox from './SuccessBox'
import { useAppSelector } from '@/shared/hooks/hook'

const AuthFormLayout: React.FC<AuthFormPropsI> = ({
  title,
  subtitle,
  buttonText,
  rightPhoto,
  isSuccess,
  successTitle,
  successMessage,
  onClick,
  children,
  disabled,
  showBackBtn,
  backToLogin,
}) => {
  const { loading } = useAppSelector((state) => state.auth)
  return (
    <div className="h-screen flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 flex justify-center items-center px-4 md:px-6 py-6 md:py-0">
        <div className="w-full max-w-[380px] h-auto md:max-h-[490px] bg-white rounded-2xl gap-4 sm:border border-gray-100 flex flex-col justify-between px-6 md:px-10 py-6 md:py-8">
          <div>
            <img src={ppsLogo} alt="logo" className="w-[140px] md:w-[170px] mb-6" />

            {isSuccess ? (
              <SuccessBox
                title={successTitle as string}
                message={successMessage as string}
              />
            ) : (
              <>
                <div className="mb-6">
                  <h1 className="text-lg md:text-xl font-semibold text-gray-800">
                    {title}
                  </h1>
                  <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
                </div>

                <div className="flex flex-col gap-4">{children}</div>
              </>
            )}
          </div>

          {!isSuccess && (
            <Button
              disabled={disabled}
              onClick={onClick}
              type="submit"
              className="w-full h-[44px] "
              buttonText={buttonText}
              isLoading={loading}
            />
          )}

          {showBackBtn && (
            <div className="mt-4">
              {isSuccess && <div className="h-[1px] bg-gray-200 w-full " />}
              <Button
                onClick={backToLogin}
                type="button"
                btnStyle="Secondary"
                className="w-full h-[44px]"
                buttonText="Back to Login"
              />
            </div>
          )}
        </div>
      </div>
      <div className="w-full md:w-1/2 flex items-center justify-center bg-white  md:p-4 ">
        {rightPhoto ? (
          <div className=" sm:max-w-[380px] md:max-w-[486px] lg:max-w-full h-full md:rounded-xl lg:rounded-none overflow-hidden flex items-center justify-center">
            <>
              <img
                src={rightPhotoTablet}
                alt="auth visual tablet"
                className="w-full h-full object-cover object-left md:rounded-xl lg:hidden"
              />

              <img
                src={rightPhoto}
                alt="auth visual desktop"
                className="hidden lg:block w-full h-full object-cover object-left"
              />
            </>
          </div>
        ) : (
          <div className="text-gray-400 text-sm">Image Not Found</div>
        )}
      </div>
    </div>
  )
}

export default AuthFormLayout
