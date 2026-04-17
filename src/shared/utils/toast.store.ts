import type { ToastI } from '../ui/toast_/toast.type'

let listeners: ((toasts: ToastI[]) => void)[] = []
let toasts: ToastI[] = []

export const toastStore = {
  subscribe: (listener: (toasts: ToastI[]) => void) => {
    listeners.push(listener)
    listener(toasts)

    return () => {
      listeners = listeners.filter((l) => l !== listener)
    }
  },

  addToast: (toast: ToastI) => {
    toasts = [toast, ...toasts].slice(0, 3) // max 3
    listeners.forEach((l) => l(toasts))
  },

  removeToast: (id: string) => {
    toasts = toasts.filter((t) => t.id !== id)
    listeners.forEach((l) => l(toasts))
  },
}
