import { useEffect } from 'react'
import { useAuthStore } from './store/authStore'
import Spinner from './components/ui/Spinner'
import AppRoutes from './routes'

export default function App() {
  const { restoreSession, isRestoring } = useAuthStore()
  useEffect(() => { restoreSession() }, [restoreSession])
  if (isRestoring) return <div className="min-h-screen flex items-center justify-center bg-gray-50"><Spinner size={32} className="text-[#4C8BF5]" /></div>
  return <AppRoutes />
}
