import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'
import AddUpdateLocation from '../components/AddUpdateLocation'

const MasterLocationPage = lazy(() => import('../pages/MasterLocationPage'))

export const masterLocationRoutes = [
  {
    ...ROUTES.MASTER_LOCATION,
    element: MasterLocationPage,
  },
  {
    ...ROUTES.MASTER_LOCATION_ADD,
    element: AddUpdateLocation,
  },
  {
    ...ROUTES.MASTER_LOCATION_UPDATE,
    element: AddUpdateLocation,
  },
]
