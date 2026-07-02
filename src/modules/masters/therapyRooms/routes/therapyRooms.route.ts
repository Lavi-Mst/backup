import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const AddUpdateTherapyRoomsPage = lazy(() => import('../pages/AddUpdateTherapyRoomsPage'))
const TherapyRoomsListPage = lazy(() => import('../pages/TherapyRoomsListPage'))

export const masterTherapyRoomsRoutes = [
  {
    ...ROUTES.MASTERS.THERAPY_ROOMS.LIST,
    element: TherapyRoomsListPage,
  },
  {
    ...ROUTES.MASTERS.THERAPY_ROOMS.ADD,
    element: AddUpdateTherapyRoomsPage,
  },
  {
    ...ROUTES.MASTERS.THERAPY_ROOMS.UPDATE,
    element: AddUpdateTherapyRoomsPage,
  },
]
