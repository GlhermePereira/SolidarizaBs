import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import * as authService from '../services/authService'
import { formatDate } from '../utils/formatters'
import Badge from '../components/ui/Badge'
import Spinner from '../components/ui/Spinner'

const tipoBadge = { admin: 'bg-purple-100 text-purple-700 border-purple-200', ong: 'bg-blue-100 text-blue-700 border-blue-200', doador: 'bg-gray-100 text-gray-700 border-gray-200' }

export default function UsuariosPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => { authService.getUsers().then(setUsers).catch(console.error).finally(() => setLoading(false)) }, [])

  const filtered = users.filter(u => u.nome.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} className="text-[#4C8BF5]" /></div>

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900">Usuários ({users.length})</h1>
        <div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar..." className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#4C8BF5] w-56" /></div>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-100 bg-gray-50/50">
            <th className="text-left py-3 px-4 font-semibold text-gray-500 text-xs">Nome</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-500 text-xs">Email</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-500 text-xs">Tipo</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-500 text-xs">Cadastro</th>
          </tr></thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                <td className="py-3 px-4 font-medium text-gray-900">{u.nome}</td>
                <td className="py-3 px-4 text-gray-600">{u.email}</td>
                <td className="py-3 px-4"><Badge className={tipoBadge[u.tipo]}>{u.tipo}</Badge></td>
                <td className="py-3 px-4 text-gray-500 text-xs">{formatDate(u.criadoEm)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="text-center py-8 text-gray-400 text-sm">Nenhum usuário encontrado.</p>}
      </div>
    </div>
  )
}
