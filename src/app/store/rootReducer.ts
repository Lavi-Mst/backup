import { combineReducers } from '@reduxjs/toolkit'
import { persistReducer } from 'redux-persist'
import { encryptTransform } from 'redux-persist-transform-encrypt'
import { ENV } from '@/shared/constants/env'
import { storage } from './storage'
import AuthReducer from '@modules/auth/features/auth.slice'
import DashboardReducer from '@modules/dashboard/features/dashboard.slice'
import appReducer from '../feature/app.slice'
import MasterLocationReducer from '@modules/masters/masterLocation/features/masterLocation.slice'
import MasterTherapyReducer from '@/modules/masters/masterTherapy/features/masterTherapy.slice'
import MasterTherapyRoomsReducer from '@modules/masters/masterTherapyRooms/features/masterTherapyRooms.slice'
import MasterRole from '@modules/masters/masterRole/features/masterRole.slice'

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
  app:appReducer,
  dashboard: DashboardReducer,
  masterLocation: MasterLocationReducer,
  masterTherapy: MasterTherapyReducer,
  masterTherapyRooms: MasterTherapyRoomsReducer,
  masterRole: MasterRole,
})

export default rootReducer
export type RootState = ReturnType<typeof rootReducer>
