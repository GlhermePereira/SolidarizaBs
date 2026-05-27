import { create } from 'zustand'
import * as authService from '../services/authService'
export const useAuthStore = create((set) => ({
  user: null, isLoading: false, isRestoring: true,
  restoreSession: async () => {
    const t = localStorage.getItem('solidarizabs_token')
    if (!t) { set({ isRestoring: false }); return }
    try {
      const user = await authService.getMe()
      if (user.tipo !== 'admin') { localStorage.removeItem('solidarizabs_token'); set({ user: null, isRestoring: false }); return }
      set({ user, isRestoring: false })
    } catch { localStorage.removeItem('solidarizabs_token'); set({ user: null, isRestoring: false }) }
  },
  login: async (email, senha) => {
    set({ isLoading: true })
    try {
      const user = await authService.login(email, senha)
      if (user.tipo !== 'admin') { authService.logout(); set({ isLoading: false }); return { success: false, error: 'Acesso restrito a administradores' } }
      set({ user, isLoading: false }); return { success: true }
    } catch (e) { set({ isLoading: false }); return { success: false, error: e.message } }
  },
  logout: () => { authService.logout(); set({ user: null }) },
}))
