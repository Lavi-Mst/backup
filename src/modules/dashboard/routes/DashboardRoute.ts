import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const DashboardPage = lazy(() => import('../pages/DashboardPage'))

export const dashboardRoutes = [
  {
    ...ROUTES.DASHBOARD,
    element: DashboardPage,
  },
]
