import axios from 'axios'
import { ENV } from '../constants/env'
import { showToast } from './toast.service'

let accessToken: string | null = null
let onUnauthorized: (() => void) | null = null
// let refreshToken: (() => void) | null = null
let refreshToken: (() => Promise<string>) | null = null

export const setAccessToken = (token: string | null) => {
  accessToken = token
}

export const setUnauthorizedHandler = (handler: () => void) => {
  onUnauthorized = handler
}

// export const setRefreshAccessToken = (handler: () => void) => {
//   refreshToken = handler
// }
export const setRefreshAccessToken = (handler: () => Promise<string>) => {
  refreshToken = handler
}

let isRefreshing = false

let failedQueue: {
  resolve: (token: string) => void
  reject: (error: unknown) => void
}[] = []

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error)
    } else if (token) {
      promise.resolve(token)
    }
  })

  failedQueue = []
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
  // async (error) => {
  //   if (!error.response) {
  //     showToast('Network error. Please check your internet connection.', 'error')
  //     return Promise.reject(error)
  //   }
  //   const message =
  //     error.response?.data?.message ||
  //     error.response?.data?.error ||
  //     'Something went wrong'
  //   const isTokenExpired = error.response?.data?.data?.tokenExpired

  //   if (error.response?.status && message) {
  //     showToast(message, 'error')
  //     if (isTokenExpired) {
  //       refreshToken?.()
  //     } else if (error.response?.status === 401) {
  //       onUnauthorized?.()
  //     }
  //   }
  //   return Promise.reject(error)
  // },
  async (error) => {
    if (!error.response) {
      showToast('Network error. Please check your internet connection.', 'error')
      return Promise.reject(error)
    }

    const originalRequest = error.config

    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      'Something went wrong'

    const isTokenExpired = error.response?.data?.data?.tokenExpired

    if (error.response?.status === 401 && isTokenExpired && !originalRequest._retry) {
      originalRequest._retry = true

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              originalRequest.headers.Authorization = `Bearer ${token}`
              resolve(axiosInstance(originalRequest))
            },
            reject,
          })
        })
      }

      isRefreshing = true

      try {
        const newAccessToken = await refreshToken?.()

        if (!newAccessToken) {
          throw new Error('Failed to refresh token')
        }

        setAccessToken(newAccessToken)

        processQueue(null, newAccessToken)

        // originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
        originalRequest.headers = {
          ...originalRequest.headers,
          Authorization: `Bearer ${newAccessToken}`,
        }

        return axiosInstance(originalRequest)
      } catch (refreshError) {
        processQueue(refreshError)

        onUnauthorized?.()

        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    if (error.response?.status && message) {
      showToast(message, 'error')

      if (error.response?.status === 401) {
        onUnauthorized?.()
      }
    }

    return Promise.reject(error)
  },
)

export default axiosInstance
