import { createSlice, isAnyOf } from '@reduxjs/toolkit'
import type { MasterLocationStateI } from '../types/masterLocation.type'
import { getAllDropDownListThunk, getAllLocationsThunk,  } from './masterLocation.thunk'



const initialState: MasterLocationStateI = {
  locationList: null,
  loading: false,
  hasFetched: false,
  error: null,
  dropdownList: null,

}

const masterLocationSlice = createSlice({
  name: 'masterLocation',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllLocationsThunk.fulfilled, (state, action) => {
        state.locationList = action.payload?.data
      })
      .addCase(getAllDropDownListThunk.fulfilled, (state, action) => {
        state.dropdownList = action.payload?.data
      })
     
      .addMatcher(isAnyOf(getAllLocationsThunk.pending), (state) => {
        state.loading = true
        state.error = null
      })
      .addMatcher(isAnyOf(getAllLocationsThunk.fulfilled), (state) => {
        state.loading = false
        state.hasFetched = true
      })
      .addMatcher(isAnyOf(getAllLocationsThunk.rejected), (state, action) => {
        state.loading = false
        state.hasFetched = true
        state.error = action.error?.message ?? 'failed.'
      })
  },
})

export default masterLocationSlice.reducer
