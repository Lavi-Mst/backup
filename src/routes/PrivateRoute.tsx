import { useAppSelector } from '@/shared/hooks/hook'
import { Navigate } from 'react-router-dom'

type Props = {
  children: React.ReactNode
  permissions?: readonly string[]
}

const PrivateRoute = ({ children, permissions }: Props) => {
  const token = useAppSelector((state) => state.auth?.data?.token)

  if (!token) {
    return <Navigate to="/login" replace />
  }

  // if (permissions && permissions.length > 0) {  // permission, commented for now
  //   const hasAccess = permissions.every((p) => userPermissions.includes(p))
  console.error(permissions)
  //   if (!hasAccess) {
  //     return <Navigate to="/unauthorized" replace />
  //   }
  // }

  return <>{children}</>
}

export default PrivateRoute
