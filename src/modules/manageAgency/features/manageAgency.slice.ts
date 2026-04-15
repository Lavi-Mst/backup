import { createSlice } from '@reduxjs/toolkit'
// import { manageAgencyThunk } from './manageAgency.thunk'
import type { ManageAgencyStateI } from '../types/manageAgency.type'

const initialState: ManageAgencyStateI = {
  data: null,
  loading: false,
  error: null,
}

const manageAgencySlice = createSlice({
  name: 'manageAgency',
  initialState,
  reducers: {},
  // extraReducers: (builder) => {
  //   builder
  //     .addCase(manageAgencyThunk.fulfilled, (state, action) => {
  //       state.data = action.payload
  //     })

  //     .addMatcher(isAnyOf(manageAgencyThunk.pending), (state) => {
  //       state.loading = true
  //       state.error = null
  //     })
  //     .addMatcher(isAnyOf(manageAgencyThunk.fulfilled), (state) => {
  //       state.loading = false
  //     })
  //     .addMatcher(isAnyOf(manageAgencyThunk.rejected), (state, action) => {
  //       state.loading = false
  //       state.error = action.error?.message ?? 'failed.'
  //     })
  // },
})

export default manageAgencySlice.reducer
