import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const AddUpdateTherapyPage = lazy(() => import('../pages/AddUpdateTherapyPage'))
const TherapyListPage = lazy(() => import('../pages/TherapyListPage'))

export const masterTherapyRoutes = [
  {
    ...ROUTES.MASTERS.THERAPY.LIST,
    element: TherapyListPage,
  },
  {
    ...ROUTES.MASTERS.THERAPY.ADD,
    element: AddUpdateTherapyPage,
  },
  {
    ...ROUTES.MASTERS.THERAPY.UPDATE,
    element: AddUpdateTherapyPage,
  },
]
