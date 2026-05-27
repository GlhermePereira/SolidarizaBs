import api from './api'

// Extrai a mensagem de erro da resposta da API
const apiError = (err) => {
  throw new Error(err.response?.data?.error || err.message)
}

// POST /api/auth/login
export const login = async (email, senha) => {
  try {
    const { data } = await api.post('/auth/login', { email, senha })
    localStorage.setItem('solidarizabs_token', data.token)
    return data.user
  } catch (err) {
    apiError(err)
  }
}

// POST /api/auth/register
// tipo: 'doador' | 'ong'
export const register = async (data, tipo) => {
  try {
    const payload = {
      nome: data.nome || data.responsavel,
      email: data.email || data.emailInst,
      senha: data.senha,
      tipo,
      nascimento: data.nascimento || null,
    }
    const { data: res } = await api.post('/auth/register', payload)
    localStorage.setItem('solidarizabs_token', res.token)
    return res.user
  } catch (err) {
    apiError(err)
  }
}

// POST /api/auth/logout
export const logout = async () => {
  try {
    await api.post('/auth/logout')
  } catch {
    // ignora erro — o importante é limpar o token local
  } finally {
    localStorage.removeItem('solidarizabs_token')
  }
}

// GET /api/auth/me  → restaurar sessão ao recarregar a página
export const getMe = async () => {
  try {
    const { data } = await api.get('/auth/me')
    return data.user
  } catch (err) {
    apiError(err)
  }
}

// GET /api/users  → lista todos (admin)
export const getUsers = async () => {
  try {
    const { data } = await api.get('/users')
    return data
  } catch (err) {
    apiError(err)
  }
}
