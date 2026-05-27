import { create } from 'zustand'
import * as ongService from '../services/ongService'

export const useOngStore = create((set, get) => ({
  ongs: [],        // ONGs aprovadas (público) ou todas (admin)
  myOng: null,     // ONG do usuário logado (tipo=ong)
  isLoading: false,

  filtros: {
    cidades: [],
    categorias: [],
    search: '',
  },

  // Carrega ONGs aprovadas — usado em páginas públicas
  fetchOngs: async () => {
    if (get().isLoading) return
    set({ isLoading: true })
    try {
      const ongs = await ongService.getApproved()
      set({ ongs, isLoading: false })
    } catch {
      set({ isLoading: false })
    }
  },

  // Carrega TODAS as ONGs — usado pelo painel admin
  fetchAllOngs: async () => {
    if (get().isLoading) return
    set({ isLoading: true })
    try {
      const ongs = await ongService.getAll()
      set({ ongs, isLoading: false })
    } catch {
      set({ isLoading: false })
    }
  },

  // Carrega a ONG do usuário logado (tipo=ong)
  fetchMyOng: async () => {
    try {
      const myOng = await ongService.getByUserId()
      set({ myOng })
    } catch {
      set({ myOng: null })
    }
  },

  // Getters derivados
  getApproved: () => get().ongs.filter((o) => o.status === 'aprovado'),

  getPending: () => get().ongs.filter((o) => o.status === 'pendente'),

  getFiltered: () => {
    const { ongs, filtros } = get()
    return ongs.filter((o) => {
      if (o.status !== 'aprovado') return false
      if (filtros.cidades.length && !filtros.cidades.includes(o.cidade)) return false
      if (filtros.categorias.length && !filtros.categorias.includes(o.categoria)) return false
      if (filtros.search && !o.nome.toLowerCase().includes(filtros.search.toLowerCase())) return false
      return true
    })
  },

  getById: (id) => get().ongs.find((o) => o.id === Number(id)),

  // Retorna myOng se userId bater, ou busca no array de ongs
  getByUserId: (userId) => {
    const { myOng, ongs } = get()
    if (myOng && myOng.userId === userId) return myOng
    return ongs.find((o) => o.userId === userId)
  },

  // Filtros
  setFiltros: (filtros) => set((state) => ({ filtros: { ...state.filtros, ...filtros } })),

  toggleCidade: (cidade) =>
    set((state) => ({
      filtros: {
        ...state.filtros,
        cidades: state.filtros.cidades.includes(cidade)
          ? state.filtros.cidades.filter((c) => c !== cidade)
          : [...state.filtros.cidades, cidade],
      },
    })),

  toggleCategoria: (categoria) =>
    set((state) => ({
      filtros: {
        ...state.filtros,
        categorias: state.filtros.categorias.includes(categoria)
          ? state.filtros.categorias.filter((c) => c !== categoria)
          : [...state.filtros.categorias, categoria],
      },
    })),

  clearFiltros: () => set({ filtros: { cidades: [], categorias: [], search: '' } }),

  // CRUD
  createOng: async (data) => {
    const newOng = await ongService.create(data)
    set({ myOng: newOng })
    return newOng
  },

  updateOng: async (id, data) => {
    const updated = await ongService.update(id, data)
    set((state) => ({
      myOng: state.myOng?.id === id ? updated : state.myOng,
      ongs: state.ongs.map((o) => (o.id === id ? updated : o)),
    }))
    return updated
  },

  approveOng: async (id) => {
    const updated = await ongService.approve(id)
    set((state) => ({
      ongs: state.ongs.map((o) => (o.id === id ? updated : o)),
    }))
  },

  rejectOng: async (id) => {
    const updated = await ongService.reject(id)
    set((state) => ({
      ongs: state.ongs.map((o) => (o.id === id ? updated : o)),
    }))
  },
}))
