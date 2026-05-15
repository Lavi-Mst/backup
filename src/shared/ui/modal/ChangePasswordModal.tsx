import { yupResolver } from '@hookform/resolvers/yup'
import FormInput from '../form/FormInput'
import FormProvider from '../form/FormProvider'
import Modal from './Modal'
import { lockIcon } from '@/assets'
import Button from '../button/Button'
import * as yup from 'yup'
import PasswordRequirements from '@/shared/utils/passwordRequired/password-required'
import { useAppDispatch } from '@/shared/hooks/hook'
import { LENGTH_CONSTANT } from '@/shared/constants/length_constant'
import { changePasswordThunk } from '@/modules/auth/features/auth.thunk'

const validationSchema = yup.object({
  password: yup.string().required('Current Password is required'),
  newPassword: yup
    .string()
    .required('New Password is required')
    .notOneOf([yup.ref('password')], 'New Password must be different from your password'),
  confirmPassword: yup
    .string()
    .required('Confirm Password is required')
    .oneOf([yup.ref('newPassword')], 'Confirm Password must match New Password'),
})

const ChangePasswordModal = ({
  isOpen,
  closeModal,
  title,
  showCloseIcon,
}: {
  isOpen: boolean
  closeModal: () => void
  title?: string
  showCloseIcon?: boolean
}) => {
  const dispatch = useAppDispatch()

  const onSubmit = async (data: {
    password: string
    newPassword: string
    confirmPassword: string
  }) => {
    const payload = {
      currentPassword: data?.password,
      newPassword: data?.newPassword,
    }
    const res = await dispatch(changePasswordThunk(payload)).unwrap()
    if (res?.statusCode == 200) {
      closeModal()
    }
  }
  return (
    <Modal
      size="sm"
      isOpen={isOpen}
      onClose={closeModal}
      title={title}
      showCloseIcon={showCloseIcon}
      childClassName="pt-0"
    >
      <FormProvider
        onSubmit={onSubmit}
        options={{
          resolver: yupResolver(validationSchema),
        }}
      >
        {(methods) => {
          const { isValid, isSubmitting } = methods.formState
          const password = methods.watch('newPassword')
          return (
            <div className="flex flex-col gap-4">
              <FormInput
                name="password"
                label="Password"
                trim={true}
                type="password"
                maxLength={LENGTH_CONSTANT.LIMIT.MAX_PASSWORD}
                placeholder="Enter password"
                startIcon={lockIcon}
                className="h-[33px]"
              />
              <div className="w-full">
                <FormInput
                  name="newPassword"
                  label="New Password"
                  trim
                  type="password"
                  maxLength={LENGTH_CONSTANT.LIMIT.MAX_PASSWORD}
                  placeholder="Enter new password"
                  startIcon={lockIcon}
                  className="h-[33px] w-full"
                />

                {password && (
                  <div className=" w-full">
                    <PasswordRequirements
                      password={password}
                      className="w-full rounded-lg px-6 p-1 shadow-sm"
                    />
                  </div>
                )}
              </div>
              <FormInput
                name="confirmPassword"
                label="Confirm Password"
                trim={true}
                type="password"
                maxLength={LENGTH_CONSTANT.LIMIT.MAX_PASSWORD}
                placeholder="Enter confirm password"
                startIcon={lockIcon}
                className="h-[33px]"
              />
              <Button
                buttonText="Submit"
                size="sm"
                fullWidth
                type="submit"
                disabled={!isValid || isSubmitting}
              />
            </div>
          )
        }}
      </FormProvider>
    </Modal>
  )
}

export default ChangePasswordModal
