import { authRoutes } from '@/modules/auth/routes/auth.route'
import { dashboardRoutes } from '@/modules/dashboard/routes/DashboardRoute'

export const appRoutes = [...authRoutes, ...dashboardRoutes]
