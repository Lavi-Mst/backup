import { createSlice, isAnyOf, type PayloadAction } from '@reduxjs/toolkit'
import type { AuthStateI, AuthStep } from '../types/auth.type'
import {
  changePasswordThunk,
  firstTimeChangePassThunk,
  forgotPassThunk,
  loginThunk,
  otpThunk,
  refreshAccessToken,
  restOtpThunk,
  restPassThunk,
} from './auth.thunk'

const initialState: AuthStateI = {
  data: null,
  loading: false,
  authToken: null,
  error: null,
  authStep: 'login',
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthState: () => initialState,
    setAuthStep: (state, action: PayloadAction<AuthStep>) => {
      state.authStep = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.authToken = action.payload?.data?.token
      })
      .addCase(otpThunk.fulfilled, (state, action) => {
        state.data = action.payload?.data
        console.log(state.data,"eeee")
        state.data.token = action.payload?.data.token
      })
      .addCase(refreshAccessToken.fulfilled, (state, action) => {
        if (state.data) {
          state.data.token = action.payload.data.token
          state.data.refreshToken = action.payload.data.refreshToken
        }
      })

      .addMatcher(
        isAnyOf(
          loginThunk.pending,
          otpThunk.pending,
          restOtpThunk.pending,
          firstTimeChangePassThunk.pending,
          restPassThunk.pending,
          forgotPassThunk.pending,
          changePasswordThunk.pending,
        ),
        (state) => {
          state.loading = true
          state.error = null
        },
      )
      .addMatcher(
        isAnyOf(
          loginThunk.fulfilled,
          otpThunk.fulfilled,
          restOtpThunk.fulfilled,
          firstTimeChangePassThunk.fulfilled,
          restPassThunk.fulfilled,
          forgotPassThunk.fulfilled,
          changePasswordThunk.fulfilled,
        ),
        (state) => {
          state.loading = false
        },
      )
      .addMatcher(
        isAnyOf(
          loginThunk.rejected,
          otpThunk.rejected,
          restOtpThunk.rejected,
          firstTimeChangePassThunk.rejected,
          restPassThunk.rejected,
          forgotPassThunk.rejected,
          changePasswordThunk.rejected,
        ),
        (state, action) => {
          state.loading = false
          state.error = action.error?.message ?? 'failed.'
        },
      )
  },
})
export const { clearAuthState, setAuthStep } = authSlice.actions
export default authSlice.reducer
