import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const AddUpdateTherapy = lazy(() => import('../components/AddUpdateTherapy'))
const MasterTherapyPage = lazy(() => import('../pages/MasterTherapyPage'))

export const masterTherapyRoutes = [
  {
    ...ROUTES.MASTER_THERAPY,
    element: MasterTherapyPage,
  },
  {
    ...ROUTES.MASTER_THERAPY_ADD,
    element: AddUpdateTherapy,
  },
  {
    ...ROUTES.MASTER_THERAPY_UPDATE,
    element: AddUpdateTherapy,
  },
]
