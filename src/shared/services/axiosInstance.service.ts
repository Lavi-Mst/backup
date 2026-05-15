import axios from 'axios'
import { ENV } from '../constants/env'
import { showToast } from './toast.service'

let accessToken: string | null = null
let onUnauthorized: (() => void) | null = null
let refreshToken: (() => void) | null = null

export const setAccessToken = (token: string | null) => {
  accessToken = token
}

export const setUnauthorizedHandler = (handler: () => void) => {
  onUnauthorized = handler
}

export const setRefreshAccessToken = (handler: () => void) => {
  refreshToken = handler
}

const axiosInstance = axios.create({
  baseURL: ENV.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    if (config.skipAuth) {
      return config
    }

    if (accessToken && config.headers) {
      config.headers.Authorization = `Bearer ${accessToken}`
    }

    return config
  },
  (error) => Promise.reject(error),
)

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    const { config, data } = response
    const { statusCode, message } = data || {}

    if (!config.skipToast) {
      if ((statusCode === 200 || statusCode === 201) && message)
        showToast(message, 'success')
    }

    if (statusCode >= 400 && statusCode < 600) {
      showToast(message, 'error')
      const isVerifyOtpApi = config.url?.includes('VerifyOtp')
      const isChangePass = config.url?.includes('ChangePassword')
      if (statusCode === 401 && !isVerifyOtpApi && !isChangePass) {
        onUnauthorized?.()
      }
    }

    return response
  },
  async (error) => {
    if (!error.response) {
      showToast('Network error. Please check your internet connection.', 'error')
      return Promise.reject(error)
    }
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      'Something went wrong'
    const isTokenExpired = error.response?.data?.data?.tokenExpired

    if (error.response?.status && message) {
      showToast(message, 'error')
      if (isTokenExpired) {
        refreshToken?.()
      } else if (error.response?.status === 401) {
        onUnauthorized?.()
      }
    }
    return Promise.reject(error)
  },
)

export default axiosInstance
