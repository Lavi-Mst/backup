import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const ManageAgencyPage = lazy(() => import('../pages/ManageAgencyPage'))

export const manageAgencyRoutes = [
  {
    ...ROUTES.MANAGE_AGENCY,
    element: ManageAgencyPage,
  },
]
