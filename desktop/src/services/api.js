import axios from 'axios'
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api', timeout: 15000, headers: { 'Content-Type': 'application/json' } })
api.interceptors.request.use((c) => { const t = localStorage.getItem('solidarizabs_token'); if (t) c.headers.Authorization = 'Bearer ' + t; return c })
api.interceptors.response.use((r) => r, (e) => { if (e.response?.status === 401) localStorage.removeItem('solidarizabs_token'); return Promise.reject(new Error(e.response?.data?.error || e.message)) })
export default api
