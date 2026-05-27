import api from './api'
export const login = async (email, senha) => { const { data } = await api.post('/auth/login', { email, senha }); localStorage.setItem('solidarizabs_token', data.token); return data.user }
export const getMe = async () => { const { data } = await api.get('/auth/me'); return data.user }
export const logout = async () => { try { await api.post('/auth/logout') } catch {} finally { localStorage.removeItem('solidarizabs_token') } }
export const getUsers = async () => { const { data } = await api.get('/users'); return data }
