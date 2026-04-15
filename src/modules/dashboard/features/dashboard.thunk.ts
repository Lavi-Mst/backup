// import { apiClient } from '@/shared/services/apiClient.service'
// import { createAsyncThunk } from '@reduxjs/toolkit'
// import { DASHBOARD_API } from '../constants/dashboard.constant'

// export const dashboardThunk = createAsyncThunk<any, any>(
//   'dashboard/get',
//   async (payload, { rejectWithValue }) => {
//     try {
//       const response = await apiClient.publicPost(DASHBOARD_API.GET, payload)
//       return response.data
//     } catch (error: any) {
//       return rejectWithValue(error.response?.data)
//     }
//   },
// )
