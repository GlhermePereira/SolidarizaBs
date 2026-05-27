import api from './api'

const apiError = (err) => {
  throw new Error(err.response?.data?.error || err.message)
}

// GET /api/reports/dashboard  → stats gerais (admin)
export const getDashboardStats = async () => {
  try {
    const { data } = await api.get('/reports/dashboard')
    return data
  } catch (err) {
    apiError(err)
  }
}

// GET /api/reports/ongs-por-cidade  → [{ cidade, count }]
export const getOngsPorCidade = async () => {
  try {
    const { data } = await api.get('/reports/ongs-por-cidade')
    return data
  } catch (err) {
    apiError(err)
  }
}

// GET /api/reports/ongs-por-categoria  → [{ categoria, count }]
export const getOngsPorCategoria = async () => {
  try {
    const { data } = await api.get('/reports/ongs-por-categoria')
    return data
  } catch (err) {
    apiError(err)
  }
}

// GET /api/reports/campanhas  → ranking ordenado por arrecadação (com ongNome)
export const getCampanhasRanking = async () => {
  try {
    const { data } = await api.get('/reports/campanhas')
    return data
  } catch (err) {
    apiError(err)
  }
}
