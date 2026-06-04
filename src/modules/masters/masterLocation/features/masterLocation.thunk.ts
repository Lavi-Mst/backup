import { apiClient } from '@/shared/services/apiClient.service'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { MASTER_LOCATION_API } from '../constants/api.constant'
import { buildQueryParams } from '@/shared/utils/cleanPayload'
import type { ApiErrorI, ApiResponseI } from '@/shared/types/api.type'
import type { AxiosError } from 'axios'
import axios from 'axios'
import type {
  GetLocationListPayload,
  LocationListResponse,
} from '../types/masterLocation.type'

export const getAllLocationsThunk = createAsyncThunk<
  ApiResponseI<LocationListResponse>,
  GetLocationListPayload
>('getAllLocationsThunk/get', async (payload, { rejectWithValue }) => {
  try {
    const queryParams = buildQueryParams(payload)
    const response = await apiClient.get<
      ApiResponseI<LocationListResponse>,
      GetLocationListPayload
    >(`${MASTER_LOCATION_API.GET_ALL_LOCATIONS}?${queryParams}`)
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})

export const archiveUnarchiveLocationThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  { id: string; isArchived: boolean }
>('archiveUnarchiveLocationThunk/toggle', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.post<ApiResponseI<unknown>>(
      MASTER_LOCATION_API.ARCHIVE_UNARCHIVE_LOCATION,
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
