import { authRoutes } from '@/modules/auth/routes/auth.route'
import { dashboardRoutes } from '@/modules/dashboard/routes/DashboardRoute'
import { masterLocationRoutes } from '@/modules/masters/location/routes/location.route'
import { masterRoleRoutes } from '@/modules/masters/role/routes/role.route'
import { masterTherapyRoutes } from '@/modules/masters/therapy/routes/therapy.route'
import { masterTherapyRoomsRoutes } from '@/modules/masters/therapyRooms/routes/therapyRooms.route'

export const appRoutes = [
  ...authRoutes,
  ...dashboardRoutes,
  ...masterLocationRoutes,
  ...masterTherapyRoutes,
  ...masterTherapyRoomsRoutes,
  ...masterRoleRoutes,
]
