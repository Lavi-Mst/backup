import { combineReducers } from '@reduxjs/toolkit'
import { persistReducer } from 'redux-persist'
import { encryptTransform } from 'redux-persist-transform-encrypt'
import { ENV } from '@/shared/constants/env'
import { storage } from './storage'
import AuthReducer from '@modules/auth/features/auth.slice'
import DashboardReducer from '@modules/dashboard/features/dashboard.slice'
import appReducer from '../feature/app.slice'
import MasterLocationReducer from '@/modules/masters/location/features/location.slice'
import MasterTherapyReducer from '@/modules/masters/therapy/features/therapy.slice'
import MasterTherapyRoomsReducer from '@/modules/masters/therapyRooms/features/therapyRooms.slice'
import MasterRole from '@/modules/masters/role/features/role.slice'

const encrypt = encryptTransform({
  secretKey: ENV.SECRET_KEY ?? 'agency-pfp-key',
  onError: (error) => {
    console.error('Encryption error:', error)
  },
})

const homePersistConfig = {
  key: 'pfp-agency-front',
  storage,
  transforms: [encrypt],
}

const persisted = persistReducer(homePersistConfig, AuthReducer)

const rootReducer = combineReducers({
  auth: persisted,
  app: appReducer,
  dashboard: DashboardReducer,
  masterLocation: MasterLocationReducer,
  masterTherapy: MasterTherapyReducer,
  masterTherapyRooms: MasterTherapyRoomsReducer,
  masterRole: MasterRole,
})

export default rootReducer
export type RootState = ReturnType<typeof rootReducer>
