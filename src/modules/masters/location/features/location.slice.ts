import { createSlice, isAnyOf } from '@reduxjs/toolkit'
import type { MasterLocationStateI } from '../types/location.type'
import {
  archiveUnarchiveLocationThunk,
  fetchLocationById,
  fetchPlaceSuggestions,
  getAllLocationsThunk,
  locationCreateUpdateThunk,
} from './location.thunk'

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
  extraReducers: (builder) => {
    builder
      .addCase(getAllLocationsThunk.fulfilled, (state, action) => {
        state.locationList = action.payload?.data
      })
      .addMatcher(
        isAnyOf(
          getAllLocationsThunk.pending,
          archiveUnarchiveLocationThunk.pending,
          locationCreateUpdateThunk.pending,
          fetchPlaceSuggestions.pending,
          fetchLocationById.pending,
        ),
        (state) => {
          state.loading = true
          state.error = null
        },
      )
      .addMatcher(
        isAnyOf(
          getAllLocationsThunk.fulfilled,
          archiveUnarchiveLocationThunk.fulfilled,
          locationCreateUpdateThunk.fulfilled,
          fetchPlaceSuggestions.fulfilled,
          fetchLocationById.fulfilled,
        ),
        (state) => {
          state.loading = false
          state.hasFetched = true
        },
      )
      .addMatcher(
        isAnyOf(
          getAllLocationsThunk.rejected,
          archiveUnarchiveLocationThunk.rejected,
          locationCreateUpdateThunk.rejected,
          fetchPlaceSuggestions.rejected,
          fetchLocationById.rejected,
        ),
        (state, action) => {
          state.loading = false
          state.hasFetched = true
          state.error = action.error?.message ?? 'failed.'
        },
      )
  },
})

export default masterLocationSlice.reducer
