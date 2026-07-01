import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const AddUpdateRole = lazy(() => import('../components/AddUpdateRole'))
const MasterRolePage = lazy(() => import('../pages/MasterRolePage'))

export const masterRoleRoutes = [
  {
    ...ROUTES.MASTERS.ROLE.LIST,
    element: MasterRolePage,
  },
  {
    ...ROUTES.MASTERS.ROLE.ADD,
    element: AddUpdateRole,
  },
  {
    ...ROUTES.MASTERS.ROLE.UPDATE,
    element: AddUpdateRole,
  },
]
