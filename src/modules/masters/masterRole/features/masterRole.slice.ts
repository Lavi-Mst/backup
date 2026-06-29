import { createSlice, isAnyOf } from '@reduxjs/toolkit'
import type { RolesStateI } from '../types/role.type'
import {
  archiveUnarchiveRoleThunk,
  getAllPermissionListing,
  getAllRoles,
  roleCreateThunk,
  roleGetById,
  roleUpdateThunk,
} from './masterRole.thunk'

const initialState: RolesStateI = {
  roleList: null,
  permissionListing: null,
  roleGetById: null,
  loading: false,
  hasFetched: false,
  error: null,
}

const masterRoleSlice = createSlice({
  name: 'masterRole',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllRoles.fulfilled, (state, action) => {
        state.roleList = action.payload?.data
      })
      .addCase(getAllPermissionListing.fulfilled, (state, action) => {
        state.permissionListing = action.payload?.data
      })
      .addCase(roleGetById.fulfilled, (state, action) => {
        state.roleGetById = action.payload?.data
      })

      .addMatcher(
        isAnyOf(
          getAllRoles.pending,
          getAllPermissionListing.pending,
          roleCreateThunk.pending,
          roleGetById.pending,
          roleUpdateThunk.pending,
          archiveUnarchiveRoleThunk.pending,
        ),
        (state) => {
          state.loading = true
          state.error = null
        },
      )
      .addMatcher(
        isAnyOf(
          getAllRoles.fulfilled,
          getAllPermissionListing.fulfilled,
          roleCreateThunk.fulfilled,
          roleGetById.fulfilled,
          roleUpdateThunk.fulfilled,
          archiveUnarchiveRoleThunk.fulfilled,
        ),
        (state) => {
          state.loading = false
          state.hasFetched = true
        },
      )
      .addMatcher(
        isAnyOf(
          getAllRoles.rejected,
          getAllPermissionListing.rejected,
          roleCreateThunk.rejected,
          roleGetById.rejected,
          roleUpdateThunk.rejected,
          archiveUnarchiveRoleThunk.rejected,
        ),
        (state, action) => {
          state.loading = false
          state.hasFetched = true
          state.error = action.error?.message ?? 'failed.'
        },
      )
  },
})

export default masterRoleSlice.reducer
