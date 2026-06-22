import { createSlice, isAnyOf } from '@reduxjs/toolkit'
import type { MasterTherapyRoomsStateI } from '../types/therapyRooms.type'
import { getAllTherapiesRoomThunk } from './masterTherapyRooms.thunk'

const initialState: MasterTherapyRoomsStateI = {
  therapyRoomList: null,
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
      .addCase(getAllTherapiesRoomThunk.fulfilled, (state, action) => {
        state.therapyRoomList = action.payload?.data
      })

      .addMatcher(isAnyOf(getAllTherapiesRoomThunk.pending), (state) => {
        state.loading = true
        state.error = null
      })
      .addMatcher(isAnyOf(getAllTherapiesRoomThunk.fulfilled), (state) => {
        state.loading = false
        state.hasFetched = true
      })
      .addMatcher(isAnyOf(getAllTherapiesRoomThunk.rejected), (state, action) => {
        state.loading = false
        state.hasFetched = true
        state.error = action.error?.message ?? 'failed.'
      })
  },
})

export default masterTherapyRoomsSlice.reducer
