import api from './api'
export const getAll = async () => { const { data } = await api.get('/ongs/all'); return data }
export const getPending = async () => { const { data } = await api.get('/ongs/admin/pending'); return data }
export const getById = async (id) => { const { data } = await api.get('/ongs/' + id); return data }
export const approve = async (id) => { const { data } = await api.patch('/ongs/' + id + '/approve'); return data }
export const reject = async (id) => { const { data } = await api.patch('/ongs/' + id + '/reject'); return data }
export const remove = async (id) => { await api.delete('/ongs/' + id) }
