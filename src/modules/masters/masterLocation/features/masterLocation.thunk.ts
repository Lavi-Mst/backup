
import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiClient } from '@/shared/services/apiClient.service'
import { MASTER_LOCATION_API } from '../constants/api.constant'
import { buildQueryParams } from '@/shared/utils/cleanPayload'
import type { ApiErrorI, ApiResponseI } from '@/shared/types/api.type'
import type { AxiosError } from 'axios'
import axios from 'axios'
import type {
  GetLocationListPayload,
  LocationListResponse,
  PlaceDetailsResponse,
  PlacesAutocompleteResponse,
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
// placesThunk.js

export const locationCreateUpdateThunk = createAsyncThunk<
  ApiResponseI<any>,
  unknown,
  { rejectValue: ApiErrorI }
>('locationCreateUpdateThunk', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.post<ApiResponseI<any>, unknown>(
      MASTER_LOCATION_API.CREATE_UPDATE_LOCATIONS,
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


export const fetchPlaceSuggestions = createAsyncThunk<
  PlacesAutocompleteResponse,
  { searchText: string },
  { rejectValue: string }
>(
  "places/fetchSuggestions",

  async ({ searchText }, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://places.googleapis.com/v1/places:autocomplete",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": import.meta.env.VITE_GOOGLE_LOCATION_API_KEY,
            "X-Goog-FieldMask":
              "suggestions.placePrediction.placeId,suggestions.placePrediction.text"
          },
          body: JSON.stringify({
            input: searchText,
            includeQueryPredictions: false
          })
        }
      );
      if (!response.ok) {
        const error = await response.json();
        return rejectWithValue(error);
      }

      const data = await response.json();

      return data
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const err = error as AxiosError<ApiErrorI>
        return rejectWithValue(err.response?.data ?? { message: 'Something went wrong' })
      }
      return rejectWithValue({ message: 'Unexpected error occurred' })
    }
  }
);
export const fetchLocationById = createAsyncThunk<
  PlaceDetailsResponse,
  { placeId: string },
  { rejectValue: string }
>(
  "places/fetchLocationById",

  async ({ placeId }, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://places.googleapis.com/v1/places/${placeId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": import.meta.env.VITE_GOOGLE_LOCATION_API_KEY,
            "X-Goog-FieldMask":
              "id,displayName,formattedAddress,location,addressComponents"
          }
        }
      );

      if (!response.ok) {
        const error = await response.json();
        return rejectWithValue(
          error?.error?.message || "Failed to fetch place"
        );
      }

      const data = await response.json() as PlaceDetailsResponse;

      return data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);


export const locationGetById = createAsyncThunk<
  ApiResponseI<any>,
  { id: string },
  { rejectValue: ApiErrorI }
>('locationGetById', async ({ id }, { rejectWithValue }) => {
  try {
    const response = await apiClient.get<ApiResponseI<any>>(
      `${MASTER_LOCATION_API.GET_LOCATION_BY_ID}/${id}`,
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


export const getAllDropDownListThunk = createAsyncThunk<
  ApiResponseI<any>,
  { fields: string },
  { rejectValue: ApiErrorI }
>(
  'location/getAllDropDownListThunk',
  async ({ fields }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponseI<any>>(
  `${MASTER_LOCATION_API.GET_ALL_DROP_DOWN_LIST}?fields=${fields}`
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

