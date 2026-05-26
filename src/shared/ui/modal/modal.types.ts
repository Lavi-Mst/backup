import type { ReactNode } from 'react'

export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  preview?: string | null

  title?: string
  size?: ModalSize
  showCloseIcon?: boolean

  className?: string
  childClassName?: string
  position?: 'center' | 'right'
}
