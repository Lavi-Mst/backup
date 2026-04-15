import { combineReducers } from '@reduxjs/toolkit'
import { persistReducer } from 'redux-persist'
import { encryptTransform } from 'redux-persist-transform-encrypt'
import { ENV } from '@/shared/constants/env'
import { storage } from './storage'
import AuthReducer from '@modules/auth/features/auth.slice'
import DashboardReducer from '@modules/dashboard/features/dashboard.slice'
import ManageAgencyReducer from '@modules/manageAgency/features/manageAgency.slice'

const encryptor = encryptTransform({
  secretKey: ENV.SECRET_KEY ?? 'superadmin-pfp-key',
  onError: (error) => {
    console.error('Encryption error:', error)
  },
})

const homePersistConfig = {
  key: 'pfp-superadmin-front',
  storage,
  transforms: [encryptor],
}

const persisted = persistReducer(homePersistConfig, AuthReducer)

const rootReducer = combineReducers({
  auth: persisted,
  dashboard: DashboardReducer,
  manageAgency: ManageAgencyReducer,
})

export default rootReducer
export type RootState = ReturnType<typeof rootReducer>
