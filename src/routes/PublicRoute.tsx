import { useAppSelector } from '@/shared/hooks/hook'
import { Navigate } from 'react-router-dom'

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const state = useAppSelector((state) => state.auth?.data)

  if (state?.token && !state?.user?.isFirstLogin) {
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}

export default PublicRoute
