import { authRoutes } from '@/modules/auth/routes/auth.route'
import { dashboardRoutes } from '@/modules/dashboard/routes/DashboardRoute'
import { masterLocationRoutes } from '@/modules/masters/masterLocation/routes/MasterLocationRoute'
import { masterTherapyRoutes } from '@/modules/masters/masterTherapy/routes/MasterTherapyRoute'

export const appRoutes = [
  ...authRoutes,
  ...dashboardRoutes,
  ...masterLocationRoutes,
  ...masterTherapyRoutes,
]
