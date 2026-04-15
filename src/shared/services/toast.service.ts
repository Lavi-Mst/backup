import { toastStore } from '../utils/toast.store'
import type { ToastType } from '../ui/Toast/toast.type'

export const showToast = (message: string, type: ToastType = 'info') => {
  const id = Date.now().toString()

  toastStore.addToast({ id, message, type })

  setTimeout(() => {
    toastStore.removeToast(id)
  }, 3000)
}
