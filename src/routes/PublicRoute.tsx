import { useAppSelector } from '@/shared/hooks/hook'
import { Navigate } from 'react-router-dom'
import { ROUTES } from './route.constant'

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const state = useAppSelector((state) => state.auth?.data)

  if (state?.token && !state?.user?.isFirstLogin) {
    return <Navigate to={ROUTES.DASHBOARD.path} replace />
  }

  return <>{children}</>
}

export default PublicRoute
