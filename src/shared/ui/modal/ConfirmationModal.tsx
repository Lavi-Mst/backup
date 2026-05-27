import Button from '../button/Button'
import Modal from './Modal'

const ConfirmationModal = ({
  isOpen,
  closeModal,
  onConfirm,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onCancel,
  text = 'Are you sure you want to proceed?',
  title,
  showCloseIcon,
  align = 'start',
}: {
  isOpen: boolean
  closeModal: () => void
  onConfirm: () => void
  onCancel?: () => void
  confirmText?: string
  cancelText?: string
  text?: string
  title?: string
  showCloseIcon?: boolean
  align?: 'start' | 'center' | 'end'
}) => {
  return (
    <Modal
      size="xs"
      isOpen={isOpen}
      onClose={closeModal}
      title={title}
      showCloseIcon={showCloseIcon}
      childClassName="mt-0"
      mobileBottomSheet={true}
    >
      <p>{text}</p>

      <div className={`mt-4 flex justify-${align} gap-2`}>
        <Button
          onClick={() => {
            if (onCancel) {
              onCancel()
            }
            closeModal()
          }}
          buttonText={cancelText}
          size="sm"
          fullWidth
          btnStyle="Secondary"
          radius="pill"
        />
        <Button
          onClick={onConfirm}
          buttonText={confirmText}
          size="sm"
          fullWidth
          radius="pill"
        />
      </div>
    </Modal>
  )
}

export default ConfirmationModal
