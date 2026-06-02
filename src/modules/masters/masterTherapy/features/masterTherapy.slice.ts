import { createSlice } from '@reduxjs/toolkit'
import type { MasterTherapyStateI } from '../types/therapy.type'

const initialState: MasterTherapyStateI = {
  therapyList: null,
  loading: false,
  hasFetched: false,
  error: null,
}

const masterTherapySlice = createSlice({
  name: 'masterTherapy',
  initialState,
  reducers: {},
  // extraReducers: (builder) => {
  //   builder
  //     .addCase(masterTherapyThunk.fulfilled, (state, action) => {
  //       state.therapyList = action.payload
  //     })

  //     .addMatcher(isAnyOf(masterTherapyThunk.pending), (state) => {
  //       state.loading = true
  //       state.error = null
  //     })
  //     .addMatcher(isAnyOf(masterTherapyThunk.fulfilled), (state) => {
  //       state.loading = false
  //     })
  //     .addMatcher(isAnyOf(masterTherapyThunk.rejected), (state, action) => {
  //       state.loading = false
  //       state.error = action.error?.message ?? 'failed.'
  //     })
  // },
})

export default masterTherapySlice.reducer
