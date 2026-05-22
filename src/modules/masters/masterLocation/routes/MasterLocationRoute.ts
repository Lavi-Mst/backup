import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const MasterLocationPage = lazy(() => import('../pages/MasterLocationPage'))

export const masterLocationRoutes = [
  {
    ...ROUTES.MASTER_LOCATION,
    element: MasterLocationPage,
  },
]
