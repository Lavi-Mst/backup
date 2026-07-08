import { toastStore } from '../utils/toast.store'
import type { ToastType } from '../ui/toast/toast.type'

const showToast = (message: string, type: ToastType = 'info') => {
  const id = Date.now().toString()

  toastStore.addToast({ id, message, type })

  setTimeout(() => {
    toastStore.removeToast(id)
  }, 3000)
}

export default showToast
