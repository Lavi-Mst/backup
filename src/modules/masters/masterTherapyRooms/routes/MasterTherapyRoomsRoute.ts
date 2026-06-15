import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const AddUpdateTherapyRooms = lazy(() => import('../components/AddUpdateTherapyRooms'))
const MasterTherapyRoomsPage = lazy(() => import('../pages/MasterTherapyRoomsPage'))

export const masterTherapyRoomsRoutes = [
  {
    ...ROUTES.MASTER_THERAPY_ROOMS,
    element: MasterTherapyRoomsPage,
  },
  {
    ...ROUTES.MASTER_THERAPY_ROOMS_ADD,
    element: AddUpdateTherapyRooms,
  },
  {
    ...ROUTES.MASTER_THERAPY_ROOMS_UPDATE,
    element: AddUpdateTherapyRooms,
  },
]
