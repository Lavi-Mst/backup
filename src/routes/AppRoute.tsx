import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import PrivateRoute from './PrivateRoute'
import PublicRoute from './PublicRoute'
import { appRoutes } from './CombinedRoutes'
import { clearAuthState } from '@/modules/auth/features/auth.slice'
import { refreshAccessToken } from '@/modules/auth/features/auth.thunk'
import { ROUTES } from './route.constant'
import {
  Loader,
  MainLayout,
  setAccessToken,
  setRefreshAccessToken,
  setUnauthorizedHandler,
  useAppDispatch,
  useAppSelector,
} from '@/shared'

const NotFound = lazy(() => import('@/shared/components/notFound/NotFound'))
const Unauthorized = lazy(() => import('@/shared/components/unAuthorized/UnAuthorized'))

export const RouterProvider = () => {
  const token = useAppSelector((state) => state.auth?.data?.token)
  const refreshToken = useAppSelector((state) => state.auth?.data?.refreshToken)
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (token) {
      setAccessToken(token)
    }
    setUnauthorizedHandler(() => {
      dispatch(clearAuthState())
    })

    setRefreshAccessToken(async () => {
      if (!refreshToken) {
        throw new Error('Refresh token not found')
      }

      const result = await dispatch(refreshAccessToken({ refreshToken })).unwrap()

      return result.data?.token
    })
  }, [token, refreshToken, dispatch])
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Navigate to={ROUTES.DASHBOARD.path} replace />} />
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
