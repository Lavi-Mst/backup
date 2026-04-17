import { combineReducers } from '@reduxjs/toolkit'
import { persistReducer } from 'redux-persist'
import { encryptTransform } from 'redux-persist-transform-encrypt'
import { ENV } from '@/shared/constants/env'
import { storage } from './storage'
import AuthReducer from '@modules/auth/features/auth.slice'
import DashboardReducer from '@modules/dashboard/features/dashboard.slice'

const encryptor = encryptTransform({
  secretKey: ENV.SECRET_KEY ?? 'agency-pfp-key',
  onError: (error) => {
    console.error('Encryption error:', error)
  },
})

const homePersistConfig = {
  key: 'pfp-agency-front',
  storage,
  transforms: [encryptor],
}

const persisted = persistReducer(homePersistConfig, AuthReducer)

const rootReducer = combineReducers({
  auth: persisted,
  dashboard: DashboardReducer,
})

export default rootReducer
export type RootState = ReturnType<typeof rootReducer>
