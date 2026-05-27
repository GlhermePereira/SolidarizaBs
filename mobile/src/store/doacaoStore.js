import { create } from 'zustand'

export const useDoacaoStore = create((set) => ({
  doacoes: [
    {
      id: 1,
      userId: 1,
      campanhaId: 1,
      valor: 50,
      createdAt: new Date().toISOString(),
    },
  ],

  addDoacao: (doacao) =>
    set((state) => ({
      doacoes: [...state.doacoes, doacao],
    })),
}))
