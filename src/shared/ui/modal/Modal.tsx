import { useEffect } from 'react'
import clsx from 'clsx'
import type { ModalProps } from './modal.types'
import { X } from 'lucide-react'
import Button from '../button/Button'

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
  position = 'center',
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
    <div
      className={clsx(
        'fixed inset-0 z-50 flex',
        position === 'center'
          ? 'items-center justify-center'
          : 'items-stretch justify-end',
      )}
    >
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Modal */}
      <div
        className={clsx(
          'relative z-10 bg-white shadow-xl flex flex-col transition-all duration-300 overflow-hidden',
          position === 'center' && clsx('w-full rounded-2xl', sizeStyles[size]),
          position === 'right' &&
            clsx('h-full w-full rounded-l-2xl animate-slide-in-right', sizeStyles[size]),

          className,
        )}
      >
        {(title || showCloseIcon) && (
          <div
            className={clsx(
              'flex items-center justify-between px-4',
              showCloseIcon ? 'py-2' : 'py-4',
              'bg-primary/20',
            )}
          >
            {/* Title */}
            <h2 className="text-xl font-semibold text-primary m-0">
              {title || 'Image Preview'}
            </h2>

            {/* Close */}
            {showCloseIcon && (
              <Button
                iconOnly
                icon={
                  <div className="w-[28px] h-[28px] border rounded-[8px] bg-primary border-primary  flex items-center justify-center">
                    <X size={18} color="white" className="" />
                  </div>
                }
                onClick={onClose}
              />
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

        <div
          className={clsx(
            'p-6 overflow-y-auto',
            !childClassName?.includes('mt-') && 'mt-6',
            position === 'center' ? 'max-h-[70vh]' : 'h-full',
            childClassName,
          )}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal
