import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const AddUpdateTherapyRooms = lazy(() => import('../components/AddUpdateTherapyRooms'))
const MasterTherapyRoomsPage = lazy(() => import('../pages/MasterTherapyRoomsPage'))

export const masterTherapyRoomsRoutes = [
  {
    ...ROUTES.MASTERS.THERAPY_ROOMS.LIST,
    element: MasterTherapyRoomsPage,
  },
  {
    ...ROUTES.MASTERS.THERAPY_ROOMS.ADD,
    element: AddUpdateTherapyRooms,
  },
  {
    ...ROUTES.MASTERS.THERAPY_ROOMS.UPDATE,
    element: AddUpdateTherapyRooms,
  },
]
