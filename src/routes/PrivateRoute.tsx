import { clearAuthState } from '@/modules/auth/features/auth.slice'
import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { ROUTES } from './route.constant'
import {
  MainLayout,
  UnAuthorized,
  useAppDispatch,
  useAppSelector,
  usePermission,
  type ActionType,
  type ModuleType,
  type ScreenType,
} from '@/shared'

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
          <UnAuthorized />
        </MainLayout>
      )
    }
  }

  return <>{children}</>
}

export default PrivateRoute
