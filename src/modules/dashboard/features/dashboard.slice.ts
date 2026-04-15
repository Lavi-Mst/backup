import { createSlice } from '@reduxjs/toolkit'
import type { DashboardStateI } from '../types/dashboard.type'
// import { dashboardThunk } from './dashboard.thunk'

const initialState: DashboardStateI = {
  data: null,
  loading: false,
  error: null,
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  // extraReducers: (builder) => {
  //   builder
  //     .addCase(dashboardThunk.fulfilled, (state, action) => {
  //       state.data = action.payload
  //     })

  //     .addMatcher(isAnyOf(dashboardThunk.pending), (state) => {
  //       state.loading = true
  //       state.error = null
  //     })
  //     .addMatcher(isAnyOf(dashboardThunk.fulfilled), (state) => {
  //       state.loading = false
  //     })
  //     .addMatcher(isAnyOf(dashboardThunk.rejected), (state, action) => {
  //       state.loading = false
  //       state.error = action.error?.message ?? 'failed.'
  //     })
  // },
})

export default dashboardSlice.reducer
