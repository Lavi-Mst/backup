import { apiClient } from '@/shared/services/apiClient.service'
import type { ApiErrorI, ApiResponseI } from '@/shared/types/api.type'
import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import axios from 'axios'
import { MASTER_THERAPY_ROOMS_API } from '../constants/api.constant'
import { buildQueryParams } from '@/shared/utils/cleanPayload'
import type {
  GetTherapyRoomListPayload,
  TherapyRoomsI,
  TherapyRoomsListResponse,
} from '../types/therapyRooms.type'

export const getAllTherapiesRoomThunk = createAsyncThunk<
  ApiResponseI<TherapyRoomsListResponse>,
  GetTherapyRoomListPayload
>('getAllTherapiesRoomThunk', async (payload, { rejectWithValue }) => {
  try {
    const queryParams = buildQueryParams(payload)
    const response = await apiClient.get<
      ApiResponseI<TherapyRoomsListResponse>,
      GetTherapyRoomListPayload
    >(`${MASTER_THERAPY_ROOMS_API.GET_ALL_THERAPY_ROOMS}?${queryParams}`)
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})

export const archiveUnarchiveTherapyRoomThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  { id: string; isArchived: boolean }
>('archiveUnarchiveTherapyRoomThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.post<ApiResponseI<unknown>>(
      MASTER_THERAPY_ROOMS_API.ARCHIVE_UNARCHIVE_THERAPY,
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

export const therapyRoomsGetById = createAsyncThunk<
  ApiResponseI<TherapyRoomsI>,
  { id: string },
  { rejectValue: ApiErrorI }
>('therapyRoomsGetById', async ({ id }, { rejectWithValue }) => {
  try {
    const response = await apiClient.get<ApiResponseI<TherapyRoomsI>>(
      `${MASTER_THERAPY_ROOMS_API.GET_THERAPY_BY_ID}/${id}`,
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

export const therapyRoomsCreateUpdateThunk = createAsyncThunk<
  ApiResponseI<TherapyRoomsI>,
  unknown,
  { rejectValue: ApiErrorI }
>('therapyRoomsCreateUpdateThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.post<ApiResponseI<TherapyRoomsI>, unknown>(
      MASTER_THERAPY_ROOMS_API.CREATE_UPDATE_THERAPY,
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
