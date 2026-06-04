import { apiClient } from '@/shared/services/apiClient.service'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { MASTER_LOCATION_API } from '../constants/api.constant'
import { buildQueryParams } from '@/shared/utils/cleanPayload'
import type { ApiResponseI } from '@/shared/types/api.type'

export const getAllLocationsThunk = createAsyncThunk<any, any>(
  'getAllLocationsThunk/get',
  async (payload, { rejectWithValue }) => {
    try {
      const queryParams = buildQueryParams(payload)
      const response = await apiClient.get<ApiResponseI<any>, any>(
        `${MASTER_LOCATION_API.GET_ALL_LOCATIONS},
        ${queryParams}`,
      )
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data)
    }
  },
)
