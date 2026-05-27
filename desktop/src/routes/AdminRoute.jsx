import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
export default function AdminRoute() {
  const { isLogged, isAdmin } = useAuth()
  if (!isLogged || !isAdmin) return <Navigate to="/login" replace />
  return <Outlet />
}
