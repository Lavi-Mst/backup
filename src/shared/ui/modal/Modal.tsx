import { useEffect } from 'react'
import clsx from 'clsx'
import type { ModalProps } from './modal.types'

const sizeStyles = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  full: 'max-w-[90vw] h-[90vh]',
}

const Modal = ({
  isOpen,
  onClose,
  children,
  title,
  preview,
  size = 'md',
  showCloseIcon = true,
  className,
  childClassName,
}: ModalProps) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Modal */}
      <div
        className={clsx(
          'relative z-10 w-full bg-white rounded-2xl shadow-xl flex flex-col',
          sizeStyles[size],
          className,
        )}
      >
        {(title || showCloseIcon) && (
          <div className="flex items-center justify-between px-8 py-6 ">
            {/* Title */}
            <h2 className="text-lg ">{title || 'Image Preview'}</h2>

            {/* Close */}
            {showCloseIcon && (
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-black text-xl"
              >
                ✕
              </button>
            )}
          </div>
        )}

        {/* Image Content */}
        {preview && (
          <div className="p-9 flex items-center justify-center ">
            <img
              src={preview}
              className="max-h-[400px] w-auto object-contain rounded-lg shadow"
            />
          </div>
        )}

        <div className={clsx('p-6 overflow-y-auto max-h-[70vh]', childClassName)}>
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal
