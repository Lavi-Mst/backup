import type { ReactNode } from 'react'

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  preview?: string | null
  childClassName?: string
  title?: string
  size?: ModalSize
  showCloseIcon?: boolean

  className?: string
}
