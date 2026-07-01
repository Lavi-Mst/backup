import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'
import AddUpdateLocation from '../components/AddUpdateLocation'

const MasterLocationPage = lazy(() => import('../pages/MasterLocationPage'))

export const masterLocationRoutes = [
  {
    ...ROUTES.MASTERS.LOCATION.LIST,
    element: MasterLocationPage,
  },
  {
    ...ROUTES.MASTERS.LOCATION.ADD,
    element: AddUpdateLocation,
  },
  {
    ...ROUTES.MASTERS.LOCATION.UPDATE,
    element: AddUpdateLocation,
  },
]
