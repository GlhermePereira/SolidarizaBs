import { useDoacaoStore } from '../store/doacaoStore'

export const useDoacoes = () => {
  const { doacoes, addDoacao } = useDoacaoStore()

  const getCountByUser = (userId) => {
    return doacoes.filter(d => d.userId === userId).length
  }

  const getTotalByUser = (userId) => {
    return doacoes
      .filter(d => d.userId === userId)
      .reduce((acc, d) => acc + Number(d.valor), 0)
  }

  return {
    doacoes,
    addDoacao,
    getCountByUser,
    getTotalByUser,
  }
}