import { apiClient } from '@/shared/services/apiClient.service'
import type { ApiErrorI, ApiResponseI } from '@/shared/types/api.type'
import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import axios from 'axios'
import type { ExitingSearchPayload, ExitingSearchResponse } from '../../../../progresspathsystems-superadmin-frontend/src/app/type/app.type'
import type { dropDownListData } from '../type/app.type'
import { APP_API } from '../constant/app.constant'

export const existingSearchThunk = createAsyncThunk<
  ApiResponseI<ExitingSearchResponse>,
  ExitingSearchPayload,
  { rejectValue: ApiErrorI }
>('existingSearchThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.publicPost<
      ApiResponseI<ExitingSearchResponse>,
      ExitingSearchPayload
    >(APP_API.EXISTING_SEARCH, payload)

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})


export const getAllDropDownListThunk = createAsyncThunk<
  ApiResponseI<dropDownListData>,
  { fields: string },
  { rejectValue: ApiErrorI }
>(
  'location/getAllDropDownListThunk',
  async ({ fields }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponseI<dropDownListData>>(
  `${APP_API.GET_ALL_DROP_DOWN_LIST}?fields=${fields}`
);

      return response.data
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const err = error as AxiosError<ApiErrorI>

        return rejectWithValue(
          err.response?.data ?? { message: 'Something went wrong' }
        )
      }

      return rejectWithValue({
        message: 'Unexpected error occurred',
      })
    }
  }
)
