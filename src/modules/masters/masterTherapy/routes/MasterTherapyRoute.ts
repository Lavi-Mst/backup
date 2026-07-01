import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const AddUpdateTherapy = lazy(() => import('../components/AddUpdateTherapy'))
const MasterTherapyPage = lazy(() => import('../pages/MasterTherapyPage'))

export const masterTherapyRoutes = [
  {
    ...ROUTES.MASTERS.THERAPY.LIST,
    element: MasterTherapyPage,
  },
  {
    ...ROUTES.MASTERS.THERAPY.ADD,
    element: AddUpdateTherapy,
  },
  {
    ...ROUTES.MASTERS.THERAPY.UPDATE,
    element: AddUpdateTherapy,
  },
]
