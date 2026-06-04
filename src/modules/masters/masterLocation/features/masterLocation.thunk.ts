import { apiClient } from '@/shared/services/apiClient.service'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { MASTER_LOCATION_API } from '../constants/api.constant'

export const getAllLocationsThunk = createAsyncThunk<any, any>(
  'getAllLocationsThunk/get',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.publicPost(
        MASTER_LOCATION_API.GET_ALL_LOCATIONS,
        payload,
      )
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data)
    }
  },
)
