import { createSlice, isAnyOf } from '@reduxjs/toolkit'
import type { MasterTherapyRoomsStateI } from '../types/therapyRooms.type'
import { getAllTherapiesThunk } from './masterTherapyRooms.thunk'

const initialState: MasterTherapyRoomsStateI = {
  therapyList: null,
  loading: false,
  hasFetched: false,
  error: null,
}

const masterTherapyRoomsSlice = createSlice({
  name: 'masterTherapyRooms',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllTherapiesThunk.fulfilled, (state, action) => {
        state.therapyList = action.payload?.data
      })

      .addMatcher(isAnyOf(getAllTherapiesThunk.pending), (state) => {
        state.loading = true
        state.error = null
      })
      .addMatcher(isAnyOf(getAllTherapiesThunk.fulfilled), (state) => {
        state.loading = false
        state.hasFetched = true
      })
      .addMatcher(isAnyOf(getAllTherapiesThunk.rejected), (state, action) => {
        state.loading = false
        state.hasFetched = true
        state.error = action.error?.message ?? 'failed.'
      })
  },
})

export default masterTherapyRoomsSlice.reducer
