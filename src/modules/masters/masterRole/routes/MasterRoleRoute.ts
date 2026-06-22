import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const AddUpdateRole = lazy(() => import('../components/AddUpdateRole'))
const MasterRolePage = lazy(() => import('../pages/MasterRolePage'))

export const masterRoleRoutes = [
  {
    ...ROUTES.MASTER_ROLE,
    element: MasterRolePage,
  },
  {
    ...ROUTES.MASTER_ROLE_ADD,
    element: AddUpdateRole,
  },
  {
    ...ROUTES.MASTER_ROLE_UPDATE,
    element: AddUpdateRole,
  },
]
