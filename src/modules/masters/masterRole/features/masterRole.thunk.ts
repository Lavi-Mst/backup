import { apiClient } from '@/shared/services/apiClient.service'
import type { ApiErrorI, ApiResponseI } from '@/shared/types/api.type'
import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import axios from 'axios'
import { MASTER_ROLES_API } from '../constants/api.constant'
import { buildQueryParams } from '@/shared/utils/cleanPayload'
import type {
  GetRolesListPayload,
  PermissionModuleI,
  RolesI,
  RolesListResponse,
} from '../types/role.type'

export const getAllRoles = createAsyncThunk<
  ApiResponseI<RolesListResponse>,
  GetRolesListPayload
>('getAllRoles', async (payload, { rejectWithValue }) => {
  try {
    const queryParams = buildQueryParams(payload)
    const response = await apiClient.get<
      ApiResponseI<RolesListResponse>,
      GetRolesListPayload
    >(`${MASTER_ROLES_API.GET_ALL_ROLES}?${queryParams}`)
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})

export const archiveUnarchiveRoleThunk = createAsyncThunk<
  ApiResponseI<unknown>,
  { id: string; isArchived: boolean }
>('archiveUnarchiveRoleThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.post<ApiResponseI<unknown>>(
      MASTER_ROLES_API.ARCHIVE_UNARCHIVE_ROLE,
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

export const roleGetById = createAsyncThunk<
  ApiResponseI<RolesI>,
  { id: string },
  { rejectValue: ApiErrorI }
>('roleGetById', async ({ id }, { rejectWithValue }) => {
  try {
    const response = await apiClient.get<ApiResponseI<RolesI>>(
      `${MASTER_ROLES_API.GET_ROLE_BY_ID}/${id}`,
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

export const roleCreateThunk = createAsyncThunk<
  ApiResponseI<RolesI>,
  unknown,
  { rejectValue: ApiErrorI }
>('roleCreateThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.post<ApiResponseI<RolesI>, unknown>(
      MASTER_ROLES_API.CREATE_ROLE,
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

export const roleUpdateThunk = createAsyncThunk<
  ApiResponseI<RolesI>,
  unknown,
  { rejectValue: ApiErrorI }
>('roleUpdateThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.post<ApiResponseI<RolesI>, unknown>(
      MASTER_ROLES_API.UPDATE_ROLE,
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

export const getAllPermissionListing = createAsyncThunk<
  ApiResponseI<PermissionModuleI[]>,
  void,
  { rejectValue: ApiErrorI }
>('getAllPermissionListing', async (_, { rejectWithValue }) => {
  try {
    const response = await apiClient.get<ApiResponseI<PermissionModuleI[]>, unknown>(
      MASTER_ROLES_API.GET_ALL_PERMISSION_LIST,
    )
    return response.data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiErrorI>
      return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
    }
    return rejectWithValue({ message: 'Unexpected error occurred' })
  }
})
