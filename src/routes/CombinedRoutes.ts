import { authRoutes } from '@/modules/auth/routes/auth.route'
import { dashboardRoutes } from '@/modules/dashboard/routes/DashboardRoute'
import { masterLocationRoutes } from '@/modules/masters/masterLocation/routes/MasterLocationRoute'

export const appRoutes = [...authRoutes, ...dashboardRoutes, ...masterLocationRoutes]
