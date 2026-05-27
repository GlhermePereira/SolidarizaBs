import { useAuthStore } from '../store/authStore'
export const useAuth = () => { const s = useAuthStore(); return { ...s, isLogged: !!s.user, isAdmin: s.user?.tipo === 'admin' } }
