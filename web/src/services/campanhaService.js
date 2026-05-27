import api from './api'

const apiError = (err) => {
  throw new Error(err.response?.data?.error || err.message)
}

// GET /api/campaigns  → todas as campanhas (público)
export const getAll = async () => {
  try {
    const { data } = await api.get('/campaigns')
    return data
  } catch (err) {
    apiError(err)
  }
}

// GET /api/campaigns?ongId=X  → campanhas de uma ONG
export const getByOngId = async (ongId) => {
  try {
    const { data } = await api.get('/campaigns', { params: { ongId } })
    return data
  } catch (err) {
    apiError(err)
  }
}

// GET /api/campaigns/:id
export const getById = async (id) => {
  try {
    const { data } = await api.get(`/campaigns/${id}`)
    return data
  } catch (err) {
    apiError(err)
  }
}

// POST /api/campaigns  → criar (tipo=ong, ONG aprovada)
export const create = async (data) => {
  try {
    const { data: res } = await api.post('/campaigns', {
      ongId: data.ongId,
      titulo: data.titulo,
      descricao: data.descricao,
      meta: Number(data.meta),
    })
    return res
  } catch (err) {
    apiError(err)
  }
}

// PUT /api/campaigns/:id  → atualizar
export const update = async (id, data) => {
  try {
    const { data: res } = await api.put(`/campaigns/${id}`, {
      titulo: data.titulo,
      descricao: data.descricao,
      meta: data.meta !== undefined ? Number(data.meta) : undefined,
    })
    return res
  } catch (err) {
    apiError(err)
  }
}

// DELETE /api/campaigns/:id  → remover
export const remove = async (id) => {
  try {
    await api.delete(`/campaigns/${id}`)
  } catch (err) {
    apiError(err)
  }
}

// PATCH /api/campaigns/:id/toggle  → ativar/desativar
export const toggleAtiva = async (id) => {
  try {
    const { data } = await api.patch(`/campaigns/${id}/toggle`)
    return data
  } catch (err) {
    apiError(err)
  }
}
