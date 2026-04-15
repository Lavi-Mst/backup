import 'axios'

declare module 'axios' {
  export interface AxiosRequestConfig {
    skipAuth?: boolean
    skipToast?: boolean
  }

  export interface InternalAxiosRequestConfig {
    skipAuth?: boolean
    skipToast?: boolean
  }
}
