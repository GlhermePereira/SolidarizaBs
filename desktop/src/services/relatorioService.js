import api from './api'
export const getDashboardStats = async () => { const { data } = await api.get('/reports/dashboard'); return data }
export const getOngsPorCidade = async () => { const { data } = await api.get('/reports/ongs-por-cidade'); return data }
export const getOngsPorCategoria = async () => { const { data } = await api.get('/reports/ongs-por-categoria'); return data }
export const getCampanhasRanking = async () => { const { data } = await api.get('/reports/campanhas'); return data }
