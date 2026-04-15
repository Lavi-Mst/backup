import { authRoutes } from '@/modules/auth/routes/AuthRoute'
import { dashboardRoutes } from '@/modules/dashboard/routes/DashboardRoute'
import { manageAgencyRoutes } from '@/modules/manageAgency/routes/ManageAgencyRoute'

export const appRoutes = [...authRoutes, ...dashboardRoutes, ...manageAgencyRoutes]
