import { clearAuthState } from '@/modules/auth/features/auth.slice'
import MainLayout from '@/shared/components/layouts/MainLayout'
import Unauthorized from '@/shared/components/unAuthorized/UnAuthorized'
import type { ActionType, ModuleType, ScreenType } from '@/shared/constants/permissions'
import { useAppDispatch, useAppSelector } from '@/shared/hooks/hook'
import { usePermission } from '@/shared/hooks/usePermission'
import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { ROUTES } from './route.constant'

type PermissionConfig = {
  module: ModuleType
  screen: ScreenType
  action: ActionType
}
type Props = {
  children: React.ReactNode
  permissions?: PermissionConfig
}

const PrivateRoute = ({ children, permissions }: Props) => {
  const token = useAppSelector((state) => state.auth?.data?.token)
  const { hasActionAccess } = usePermission()
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (!token) {
      dispatch(clearAuthState())
    }
  }, [token, dispatch])

  if (!token) {
    return <Navigate to={ROUTES.LOGIN.path} replace />
  }

  if (permissions) {
    const hasAccess = hasActionAccess(
      permissions.module,
      permissions.screen,
      permissions.action,
    )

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
