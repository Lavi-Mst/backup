import { ppsLogo } from '@/assets'
import type { AuthFormPropsI } from '../types/auth.type'
import Button from '@/shared/ui/button_/Button'
import SuccessBox from './SuccessBox'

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
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="flex flex-col md:flex-row w-full max-w-[772px] md:min-h-[490px] bg-white overflow-hidden rounded-[15px] border border-gray-100">
        <div className="w-full md:w-[386px] flex flex-col justify-start px-10 py-10 pt-8">
          <img src={ppsLogo} alt="logo" className="w-[192px]" />
          {isSuccess ? (
            <SuccessBox
              title={successTitle as string}
              message={successMessage as string}
            />
          ) : (
            <div>
              <div className="mb-5 mt-[40px] gap-[5px]">
                <h1 className="text-xl md:text-2xl font-bold m-0">{title}</h1>
                <p className="text-sm text-gray-500 m-0">{subtitle}</p>
              </div>

              <div className="flex flex-col gap-4 mb-5 mt-px">{children}</div>
            </div>
          )}

          {!isSuccess && (
            <Button
              disabled={disabled}
              onClick={onClick}
              type="submit"
              className="w-full h-[43px] "
              buttonText={buttonText}
            />
          )}

          {showBackBtn && (
            <div className="mt-5">
              {isSuccess && <div className="h-[1px] bg-gray-200 w-full" />}
              <Button
                onClick={backToLogin}
                type="button"
                btnStyle="Secondary"
                className="w-full mt-5 h-[43px]"
                buttonText="Back to Login"
              />
            </div>
          )}
        </div>

        <div className="w-full md:w-[386px] bg-gray-100">
          {rightPhoto ? (
            <img
              src={rightPhoto}
              alt="auth"
              className="w-full h-full object-cover rounded-b-xl md:rounded-none md:rounded-r-[15px]"
            />
          ) : (
            <div className="h-full flex items-center justify-center">
              <p className="font-medium text-sm">Image Not Found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AuthFormLayout
