import { apiClient } from '@/shared/services/apiClient.service'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { AUTH_API } from '../constants/auth.constant'
import type { ApiErrorI, ApiResponseI } from '@/shared/types/api.type'
import type { OtpPayload, OtpResponseI } from '@/shared/types/globalAuth.type'
import axios, { AxiosError } from 'axios'
import type {
  ChangePasswordI,
  FirstTimeChangePassPayload,
  ForgotPassPayload,
  LoginPayload,
  LoginResponseI,
  RefreshAccessTokenI,
  RefreshAccessTokenPayload,
  ResentOtpPayload,
} from '../types/auth.type'

export const loginThunk = createAsyncThunk<
  ApiResponseI<LoginResponseI>,
  LoginPayload,
  { rejectValue: ApiErrorI }
>('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<
      ApiResponseI<LoginResponseI>,
      LoginPayload
    >(AUTH_API.LOGIN, payload)

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})

export const otpThunk = createAsyncThunk<
  ApiResponseI<OtpResponseI>,
  OtpPayload,
  { rejectValue: ApiErrorI }
>('auth/otp', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<ApiResponseI<OtpResponseI>, OtpPayload>(
      AUTH_API.OTP,
      payload,
    )

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})

export const refreshAccessToken = createAsyncThunk<
  ApiResponseI<RefreshAccessTokenI>,
  RefreshAccessTokenPayload,
  { rejectValue: ApiErrorI }
>('auth/refreshAccessToken', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<
      ApiResponseI<RefreshAccessTokenI>,
      RefreshAccessTokenPayload
    >(AUTH_API.REFRESH_TOKEN, payload)

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})

export const restOtpThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  ResentOtpPayload,
  { rejectValue: ApiErrorI }
>('auth/restOtp', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<ApiResponseI<unknown>, ResentOtpPayload>(
      AUTH_API.RESEND_OTP,
      payload,
    )

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})

export const firstTimeChangePassThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  FirstTimeChangePassPayload,
  { rejectValue: ApiErrorI }
>('auth/firstTimeChangePassThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<
      ApiResponseI<unknown>,
      FirstTimeChangePassPayload
    >(AUTH_API.FIRST_TIME_CHANGE_PASS, payload)

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})

export const restPassThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  FirstTimeChangePassPayload,
  { rejectValue: ApiErrorI }
>('auth/restPassThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<
      ApiResponseI<unknown>,
      FirstTimeChangePassPayload
    >(AUTH_API.RESET_PASS, payload)

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})

export const forgotPassThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  ForgotPassPayload,
  { rejectValue: ApiErrorI }
>('auth/forgotPassThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<ApiResponseI<unknown>, ForgotPassPayload>(
      AUTH_API.FORGOT_PASSWORD,
      payload,
    )

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})

export const changePasswordThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  ChangePasswordI,
  { rejectValue: ApiErrorI }
>('auth/changePasswordThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.post<ApiResponseI<unknown>, ChangePasswordI>(
      AUTH_API.CHANGE_PASSWORD,
      payload,
    )

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})

export const logoutThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  void,
  { rejectValue: ApiErrorI }
>('auth/changePasswordThunk', async (_, { rejectWithValue }) => {
  try {
    const response = await apiClient.post<ApiResponseI<unknown>, void>(AUTH_API.LOGOUT)

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})
