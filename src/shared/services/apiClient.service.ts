import type { AxiosRequestConfig } from 'axios'
import axiosInstance from './axiosInstance.service'

const apiClient = {
  publicGet: <T = unknown>(url: string, config?: AxiosRequestConfig) =>
    axiosInstance.get<T>(url, config),

  post: <T = unknown, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig) =>
    axiosInstance.post<T>(url, data, config),

  get: <T = unknown, D = unknown>(url: string, params?: D, config?: AxiosRequestConfig) =>
    axiosInstance.get<T>(url, {
      params,
      skipToast: true,
      ...config,
    }),

  publicPost: <T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig,
  ) =>
    axiosInstance.post<T>(url, data, {
      skipAuth: true,
      ...config,
    }),
}

export default apiClient
