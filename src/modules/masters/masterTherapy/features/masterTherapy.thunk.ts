// import { apiClient } from '@/shared/services/apiClient.service'
// import { createAsyncThunk } from '@reduxjs/toolkit'
// import { MASTER_LOCATION_API } from '../constants/masterLocation.constant'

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
