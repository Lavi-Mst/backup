import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import PrivateRoute from './PrivateRoute'
import PublicRoute from './PublicRoute'
import { appRoutes } from './CombinedRoutes'
import MainLayout from '@/shared/components/layouts/MainLayout'
import Loader from '@/shared/ui/loader_/Loader'
import { useAppDispatch, useAppSelector } from '@/shared/hooks/hook'
import {
  setAccessToken,
  setUnauthorizedHandler,
} from '@/shared/services/axiosInstance.service'
import { clearAuthState } from '@/modules/auth/features/auth.slice'

const NotFound = lazy(() => import('@/shared/components/notFound/NotFound'))
const Unauthorized = lazy(() => import('@/shared/components/unAuthorized/UnAuthorized'))

export const RouterProvider = () => {
  const token = useAppSelector((state) => state.auth?.data?.token)
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (token) {
      setAccessToken(token)
    }

    setUnauthorizedHandler(() => {
      dispatch(clearAuthState())
    })
  }, [token, dispatch])
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          {appRoutes?.map((route, index) => {
            const Component = route.element
            const element = route.isPrivate ? (
              <PrivateRoute permissions={route.permissions}>
                <MainLayout>
                  <Component />
                </MainLayout>
              </PrivateRoute>
            ) : (
              <PublicRoute>
                <Component />
              </PublicRoute>
            )

            return <Route key={index} path={route.path} element={element} />
          })}
          <Route path="*" element={<NotFound />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
