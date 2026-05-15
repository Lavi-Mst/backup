import { clearAuthState } from '@/modules/auth/features/auth.slice'
import MainLayout from '@/shared/components/layouts/MainLayout'
import Unauthorized from '@/shared/components/unAuthorized/UnAuthorized'
import type { ModuleType, ScreenType } from '@/shared/constants/permission.constant'
import { useAppDispatch, useAppSelector } from '@/shared/hooks/hook'
import { usePermission } from '@/shared/hooks/usePermission'
import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'

type PermissionConfig = {
  module: ModuleType
  screen: ScreenType
}
type Props = {
  children: React.ReactNode
  permissions?: PermissionConfig
}

const PrivateRoute = ({ children, permissions }: Props) => {
  const token = useAppSelector((state) => state.auth?.data?.token)
  const { hasScreenAccess } = usePermission()
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (!token) {
      dispatch(clearAuthState())
    }
  }, [token, dispatch])

  if (!token) {
    return <Navigate to="/login" replace />
  }

  if (permissions) {
    const hasAccess = hasScreenAccess(permissions.module, permissions.screen)

    if (!hasAccess) {
      return (
        <MainLayout>
          <Unauthorized />
        </MainLayout>
      )
    }
  }

  return <>{children}</>
}

export default PrivateRoute
