import { apiClient } from '@/shared/services/apiClient.service'
import type { ApiErrorI, ApiResponseI } from '@/shared/types/api.type'
import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import axios from 'axios'
import { MASTER_THERAPY_API } from '../constants/api.constant'
import { buildQueryParams } from '@/shared/utils/cleanPayload'
import type { GetTherapyListPayload, TherapyI, TherapyListResponse } from '../types/therapy.type'

export const getAllTherapiesThunk = createAsyncThunk<ApiResponseI<TherapyListResponse>, GetTherapyListPayload>(
  'getAllTherapiesThunk/get',
  async (payload, { rejectWithValue }) => {
    try {
      const queryParams = buildQueryParams(payload)
      const response = await apiClient.get<ApiResponseI<TherapyListResponse>, GetTherapyListPayload>(
        `${MASTER_THERAPY_API.GET_ALL_THERAPY}?${queryParams}`,
      )
      return response.data
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const err = error as AxiosError<ApiErrorI>
        return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
      }
      return rejectWithValue({ message: 'Unexpected error occurred' })
    }
  },
)

export const archiveUnarchiveTherapyThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  { id: string; isArchived: boolean }
>('archiveUnarchiveTherapyThunk/toggle', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.post<ApiResponseI<unknown>>(
      MASTER_THERAPY_API.ARCHIVE_UNARCHIVE_THERAPY,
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

export const therapyGetById = createAsyncThunk<
  ApiResponseI<TherapyI>,
  { id: string },
  { rejectValue: ApiErrorI }
>('therapyGetById', async ({ id }, { rejectWithValue }) => {
  try {
    const response = await apiClient.get<ApiResponseI<TherapyI>>(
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
  ApiResponseI<TherapyI>,
  unknown,
  { rejectValue: ApiErrorI }
>('therapyCreateUpdateThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.post<ApiResponseI<TherapyI>, unknown>(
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
