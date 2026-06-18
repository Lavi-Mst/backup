import { authRoutes } from '@/modules/auth/routes/auth.route'
import { dashboardRoutes } from '@/modules/dashboard/routes/DashboardRoute'
import { masterLocationRoutes } from '@/modules/masters/masterLocation/routes/MasterLocationRoute'
import { masterRoleRoutes } from '@/modules/masters/masterRole/routes/MasterRoleRoute'
import { masterTherapyRoutes } from '@/modules/masters/masterTherapy/routes/MasterTherapyRoute'
import { masterTherapyRoomsRoutes } from '@/modules/masters/masterTherapyRooms/routes/MasterTherapyRoomsRoute'

export const appRoutes = [
  ...authRoutes,
  ...dashboardRoutes,
  ...masterLocationRoutes,
  ...masterTherapyRoutes,
  ...masterTherapyRoomsRoutes,
  ...masterRoleRoutes,
]
