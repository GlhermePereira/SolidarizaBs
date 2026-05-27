import { useEffect } from 'react'
import { useOngStore } from '../store/ongStore'
import { useAuthStore } from '../store/authStore'

export const useOngs = () => {
  const store = useOngStore()
  const user = useAuthStore((s) => s.user)

  useEffect(() => {
    if (user?.tipo === 'admin') {
      // Admin sempre busca dados frescos a cada montagem de página
      store.fetchAllOngs()
    } else if (user?.tipo === 'ong') {
      // ONG sempre garante que seus dados estão carregados
      store.fetchMyOng()
    } else {
      // Público: só busca se ainda não carregou
      if (store.ongs.length === 0) store.fetchOngs()
    }
  }, []) // roda em todo mount — garante dados atualizados

  return store
}
