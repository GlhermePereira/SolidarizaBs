import api, { uploadFile } from './api'

const apiError = (err) => {
  throw new Error(err.response?.data?.error || err.message)
}

// GET /api/ongs  → ONGs aprovadas (público), suporta ?cidade=&categoria=&search=
export const getApproved = async (filtros = {}) => {
  try {
    const { data } = await api.get('/ongs', { params: filtros })
    return data
  } catch (err) {
    apiError(err)
  }
}

// GET /api/ongs/all  → todas as ONGs (admin)
export const getAll = async () => {
  try {
    const { data } = await api.get('/ongs/all')
    return data
  } catch (err) {
    apiError(err)
  }
}

// GET /api/ongs/admin/pending  → ONGs pendentes (admin)
export const getPending = async () => {
  try {
    const { data } = await api.get('/ongs/admin/pending')
    return data
  } catch (err) {
    apiError(err)
  }
}

// GET /api/ongs/me  → ONG do usuário logado (tipo=ong)
export const getByUserId = async () => {
  try {
    const { data } = await api.get('/ongs/me')
    return data
  } catch (err) {
    if (err.response?.status === 404) return null
    apiError(err)
  }
}

// GET /api/ongs/:id  → detalhes + campanhas ativas (público)
export const getById = async (id) => {
  try {
    const { data } = await api.get(`/ongs/${id}`)
    return data
  } catch (err) {
    apiError(err)
  }
}

// POST /api/ongs  → cadastrar ONG (tipo=ong)
export const create = async (data) => {
  try {
    const payload = {
      nome: data.nome,
      descricao: data.descricao,
      categoria: data.categoria,
      cidade: data.cidade,
      endereco: data.endereco,
      cnpj: data.cnpj,
      pixChave: data.pixChave,
      pixTipo: data.pixTipo,
      email: data.email,
      telefone: data.telefone,
      instagram: data.instagram || '',
    }
    const { data: res } = await api.post('/ongs', payload)
    return res
  } catch (err) {
    apiError(err)
  }
}

// POST /api/ongs/:id/foto  → upload de foto (multipart/form-data)
export const uploadFoto = async (ongId, file) => {
  try {
    const { data } = await uploadFile(`/ongs/${ongId}/foto`, file)
    return data
  } catch (err) {
    apiError(err)
  }
}

// PUT /api/ongs/:id  → atualizar ONG (dono ou admin)
export const update = async (id, data) => {
  try {
    const { data: res } = await api.put(`/ongs/${id}`, data)
    return res
  } catch (err) {
    apiError(err)
  }
}

// PATCH /api/ongs/:id/approve  → aprovar (admin)
export const approve = async (id) => {
  try {
    const { data } = await api.patch(`/ongs/${id}/approve`)
    return data
  } catch (err) {
    apiError(err)
  }
}

// PATCH /api/ongs/:id/reject  → rejeitar (admin)
export const reject = async (id) => {
  try {
    const { data } = await api.patch(`/ongs/${id}/reject`)
    return data
  } catch (err) {
    apiError(err)
  }
}

// DELETE /api/ongs/:id  → remover (admin)
export const remove = async (id) => {
  try {
    await api.delete(`/ongs/${id}`)
  } catch (err) {
    apiError(err)
  }
}
