import { useEffect, useState } from 'react'
import { toastStore } from '../../utils/toast.store'
import type { ToastI } from './toast.type'
import {
  CheckCircleFilled,
  CloseCircleFilled,
  CloseOutlined,
  ExclamationCircleFilled,
  InfoCircleFilled,
} from '@ant-design/icons'

const configMap = {
  success: {
    title: 'Success',
    icon: <CheckCircleFilled className="text-green-500 text-sm" />,
    bg: 'bg-[#F6FFED] border-[#B7EB8F]',
  },
  error: {
    title: 'Error',
    icon: <CloseCircleFilled className="text-red-500 text-sm" />,
    bg: 'bg-[#FFF2F0] border-[#FFCCC7]',
  },
  warning: {
    title: 'Warning',
    icon: <ExclamationCircleFilled className="text-yellow-500 text-sm" />,
    bg: 'bg-[#FFFBE6] border-[#FFE58F]',
  },
  info: {
    title: 'Info',
    icon: <InfoCircleFilled className="text-blue-500 text-sm" />,
    bg: 'bg-[#E6F7FF] border-[#91D5FF]',
  },
}

const ToastContainer = () => {
  const [toasts, setToasts] = useState<ToastI[]>([])

  useEffect(() => {
    return toastStore.subscribe(setToasts)
  }, [])

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3">
      {toasts.map((toast) => {
        const config = configMap[toast.type]

        return (
          <div
            key={toast.id}
            className={`relative flex gap-3 p-4 pr-10 rounded-lg border w-[320px] shadow-md ${config.bg}`}
          >
            {/* Icon */}
            <div className="mt-0">{config.icon}</div>

            {/* Content */}
            <div>
              <p className="text-sm font-semibold text-gray-800">{config.title}</p>
              <p className="text-xs text-gray-600 mt-0.5">{toast.message}</p>
            </div>

            {/* Close */}
            <CloseOutlined
              className="absolute right-3 top-3
               text-black 
               text-xs cursor-pointer
               border border-black
               rounded-full 
               w-5 h-5
               flex items-center justify-center
               transition"
              onClick={() => toastStore.removeToast(toast.id)}
            />
          </div>
        )
      })}
    </div>
  )
}

export default ToastContainer
