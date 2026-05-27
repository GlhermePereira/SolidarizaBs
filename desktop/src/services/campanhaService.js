import api from './api'
export const getAll = async () => { const { data } = await api.get('/campaigns'); return data }
export const remove = async (id) => { await api.delete('/campaigns/' + id) }
