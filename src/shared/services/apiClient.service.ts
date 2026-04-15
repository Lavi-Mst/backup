import type { AxiosRequestConfig } from 'axios'
import axiosInstance from './axiosInstance.service'

export const apiClient = {
  get: <T = unknown>(url: string, config?: AxiosRequestConfig) =>
    axiosInstance.get<T>(url, config),

  post: <T = unknown, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig) =>
    axiosInstance.post<T>(url, data, config),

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
