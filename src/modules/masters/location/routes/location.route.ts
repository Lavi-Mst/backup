import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const LocationListPage = lazy(() => import('../pages/LocationListPage'))
const AddUpdateLocationPage = lazy(() => import('../pages/AddUpdateLocationPage'))

export const masterLocationRoutes = [
  {
    ...ROUTES.MASTERS.LOCATION.LIST,
    element: LocationListPage,
  },
  {
    ...ROUTES.MASTERS.LOCATION.ADD,
    element: AddUpdateLocationPage,
  },
  {
    ...ROUTES.MASTERS.LOCATION.UPDATE,
    element: AddUpdateLocationPage,
  },
]
