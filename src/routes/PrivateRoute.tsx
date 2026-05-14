import MainLayout from '@/shared/components/layouts/MainLayout'
import Unauthorized from '@/shared/components/unAuthorized/UnAuthorized'
import type { ModuleType, ScreenType } from '@/shared/constants/permission.constant'
import { useAppSelector } from '@/shared/hooks/hook'
import { usePermission } from '@/shared/hooks/usePermission'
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

  if (!token) {
    return <Navigate to="/login" replace />
  }

  console.log(permissions, 'dddsssd')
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
