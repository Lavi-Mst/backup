import { lazy } from 'react'
import { ROUTES } from '@/routes/route.constant'

const LoginPage = lazy(() => import('../pages/LoginPage'))
const ResetPassword = lazy(() => import('../pages/RestPasswordPage'))

export const authRoutes = [
  {
    ...ROUTES.LOGIN,
    element: LoginPage,
  },

  {
    ...ROUTES.REST_PASSWORD,
    element: ResetPassword,
  },
]
