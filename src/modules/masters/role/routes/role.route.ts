import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const AddUpdateRolePage = lazy(() => import('../pages/AddUpdateRolePage'))
const RoleListPage = lazy(() => import('../pages/RoleListPage'))

export const masterRoleRoutes = [
  {
    ...ROUTES.MASTERS.ROLE.LIST,
    element: RoleListPage,
  },
  {
    ...ROUTES.MASTERS.ROLE.ADD,
    element: AddUpdateRolePage,
  },
  {
    ...ROUTES.MASTERS.ROLE.UPDATE,
    element: AddUpdateRolePage,
  },
]
