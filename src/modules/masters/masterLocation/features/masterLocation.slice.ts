import { createSlice } from '@reduxjs/toolkit'
import type { MasterLocationStateI } from '../types/masterLocation.type'

const initialState: MasterLocationStateI = {
  locationList: null,
  loading: false,
  hasFetched: false,
  error: null,
}

const masterLocationSlice = createSlice({
  name: 'masterLocation',
  initialState,
  reducers: {},
  // extraReducers: (builder) => {
  //   builder
  //     .addCase(masterLocationThunk.fulfilled, (state, action) => {
  //       state.data = action.payload
  //     })

  //     .addMatcher(isAnyOf(masterLocationThunk.pending), (state) => {
  //       state.loading = true
  //       state.error = null
  //     })
  //     .addMatcher(isAnyOf(masterLocationThunk.fulfilled), (state) => {
  //       state.loading = false
  //     })
  //     .addMatcher(isAnyOf(masterLocationThunk.rejected), (state, action) => {
  //       state.loading = false
  //       state.error = action.error?.message ?? 'failed.'
  //     })
  // },
})

export default masterLocationSlice.reducer
