// import { apiClient } from '@/shared/services/apiClient.service'
// import { createAsyncThunk } from '@reduxjs/toolkit'
// import { MASTER_LOCATION_API } from '../constants/masterLocation.constant'

import { apiClient } from "@/shared/services/apiClient.service"
import type { ApiErrorI, ApiResponseI } from "@/shared/types/api.type"
import { createAsyncThunk } from "@reduxjs/toolkit"
import type { AxiosError } from "axios"
import axios from "axios"
import { MASTER_THERAPY_API } from "../constants/api.constant"

// export const masterLocationThunk = createAsyncThunk<any, any>(
//   'masterLocation/get',
//   async (payload, { rejectWithValue }) => {
//     try {
//       const response = await apiClient.publicPost(MASTER_LOCATION_API.GET, payload)
//       return response.data
//     } catch (error: any) {
//       return rejectWithValue(error.response?.data)
//     }
//   },
// )




export const therapyGetById = createAsyncThunk<
  ApiResponseI<any>,
  { id: string },
  { rejectValue: ApiErrorI }
>('locationGetById', async ({ id }, { rejectWithValue }) => {
  try {
    const response = await apiClient.get<ApiResponseI<any>>(
      `${MASTER_THERAPY_API.GET_THERAPY_BY_ID}/${id}`,
    )

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(
        err.response?.data ?? {
          message: 'Something went wrong',
        },
      )
    }

    return rejectWithValue({
      message: 'Unexpected error occurred',
    })
  }
})


export const therapyCreateUpdateThunk = createAsyncThunk<
  ApiResponseI<any>,
  unknown,
  { rejectValue: ApiErrorI }
>('locationCreateUpdateThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.post<ApiResponseI<any>, unknown>(
      MASTER_THERAPY_API.CREATE_UPDATE_THERAPY,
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