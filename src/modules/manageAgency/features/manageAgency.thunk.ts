// import { apiClient } from '@/shared/services/apiClient.service'
// import { createAsyncThunk } from '@reduxjs/toolkit'
// import { MANAGE_AGENCY_API } from '../constants/manageAgency.constant'

// export const manageAgencyThunk = createAsyncThunk<any, any>(
//   'manageAgency/get',
//   async (payload, { rejectWithValue }) => {
//     try {
//       const response = await apiClient.publicPost(MANAGE_AGENCY_API.GET, payload)
//       return response.data
//     } catch (error: any) {
//       return rejectWithValue(error.response?.data)
//     }
//   },
// )
