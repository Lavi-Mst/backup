// import { apiClient } from '@/shared/services/apiClient.service'
// import { createAsyncThunk } from '@reduxjs/toolkit'
// import { AUTH_API } from '../constants/auth.constant'
// import type { ApiErrorI, ApiResponseI } from '@/shared/types/api.type'
// import type { firstTimeChangePassPayload, forgotPassPayload, LoginPayload, LoginResponse, OtpPayload, OtpResponse, ResentOtpPayload } from '@/shared/types/auth.type'
// import axios, { AxiosError } from 'axios'

// export const loginThunk = createAsyncThunk<
//   ApiResponseI<LoginResponse>,
//   LoginPayload,
//   { rejectValue: ApiErrorI }
// >('auth/login', async (payload, { rejectWithValue }) => {
//   try {
//     const response = await apiClient.publicPost<
//       ApiResponseI<LoginResponse>,
//       LoginPayload
//     >(AUTH_API.LOGIN, payload)

//     return response.data
//   } catch (error: unknown) {
//     if (axios.isAxiosError(error)) {
//       const err = error as AxiosError<ApiErrorI>
//       return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
//     }
//     return rejectWithValue({ message: 'Unexpected error occurred' })
//   }
// })

// export const otpThunk = createAsyncThunk<ApiResponseI<OtpResponse>, OtpPayload>(
//   'auth/otp',
//   async (payload, { rejectWithValue }) => {
//     try {
//       const response = await apiClient.publicPost(AUTH_API.OTP, payload)
//       return response.data
//     } catch (error: unknown) {
//        const err = error as AxiosError<ApiErrorI>
//       return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
//     }
//   },
// )
// export const restOtpThunk = createAsyncThunk<ApiResponseI<unknown>, ResentOtpPayload>(
//   'auth/restOtp',
//   async (payload, { rejectWithValue }) => {
//     try {
//       const response = await apiClient.publicPost(AUTH_API.RESEND_OTP, payload)
//       return response.data
//     } catch (error: unknown) {
//        const err = error as AxiosError<ApiErrorI>
//       return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
//     }
//   },
// )
// export const firstTimeChangePassThunk = createAsyncThunk<ApiResponseI<unknown>, firstTimeChangePassPayload>(
//   'auth/firstTimeChangePassThunk',
//   async (payload, { rejectWithValue }) => {
//     try {
//       const response = await apiClient.publicPost(
//         AUTH_API.FIRST_TIME_CHANGE_PASS,
//         payload,
//       )
//       return response.data
//     } catch (error: unknown) {
//        const err = error as AxiosError<ApiErrorI>
//       return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
//     }
//   },
// )
// export const restPassThunk = createAsyncThunk<ApiResponseI<unknown>, firstTimeChangePassPayload>(
//   'auth/restPassThunk',
//   async (payload, { rejectWithValue }) => {
//     try {
//       const response = await apiClient.publicPost(AUTH_API.RESEND_OTP, payload)
//       return response.data
//     } catch (error: unknown) {
//        const err = error as AxiosError<ApiErrorI>
//       return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
//     }
//   },
// )
// export const forgotPassThunk = createAsyncThunk<ApiResponseI<unknown>, forgotPassPayload>(
//   'auth/forgotPassThunk',
//   async (payload, { rejectWithValue }) => {
//     try {
//       const response = await apiClient.publicPost(AUTH_API.FORGOT_PASSWORD, payload)
//       return response.data
//     } catch (error: unknown) {
//        const err = error as AxiosError<ApiErrorI>
//       return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
//     }
//   },
// )

import { apiClient } from '@/shared/services/apiClient.service'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { AUTH_API } from '../constants/auth.constant'
import type { ApiErrorI, ApiResponseI } from '@/shared/types/api.type'
import type {
  firstTimeChangePassPayload,
  forgotPassPayload,
  LoginPayload,
  LoginResponse,
  OtpPayload,
  OtpResponse,
  ResentOtpPayload,
} from '@/shared/types/auth.type'
import axios, { AxiosError } from 'axios'

// LOGIN
export const loginThunk = createAsyncThunk<
  ApiResponseI<LoginResponse>,
  LoginPayload,
  { rejectValue: ApiErrorI }
>('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<
      ApiResponseI<LoginResponse>,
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

// OTP
export const otpThunk = createAsyncThunk<
  ApiResponseI<OtpResponse>,
  OtpPayload,
  { rejectValue: ApiErrorI }
>('auth/otp', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<ApiResponseI<OtpResponse>, OtpPayload>(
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

// RESEND OTP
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

// FIRST TIME CHANGE PASSWORD
export const firstTimeChangePassThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  firstTimeChangePassPayload,
  { rejectValue: ApiErrorI }
>('auth/firstTimeChangePassThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<
      ApiResponseI<unknown>,
      firstTimeChangePassPayload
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

// RESET PASSWORD
export const restPassThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  firstTimeChangePassPayload,
  { rejectValue: ApiErrorI }
>('auth/restPassThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<
      ApiResponseI<unknown>,
      firstTimeChangePassPayload
    >(AUTH_API.RESEND_OTP, payload)

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})

// FORGOT PASSWORD
export const forgotPassThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  forgotPassPayload,
  { rejectValue: ApiErrorI }
>('auth/forgotPassThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<ApiResponseI<unknown>, forgotPassPayload>(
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
