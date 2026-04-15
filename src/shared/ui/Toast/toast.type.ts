export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface ToastI {
  id: string
  message: string
  type: ToastType
}
