import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, XCircle, Eye, Trash2, Search } from 'lucide-react'
import toast from 'react-hot-toast'
import * as ongService from '../services/ongService'
import { getCategoriaStyle } from '../utils/helpers'
import Badge from '../components/ui/Badge'
import Spinner from '../components/ui/Spinner'

export default function OngsPage() {
  const [ongs, setOngs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => { ongService.getAll().then(setOngs).catch(() => toast.error('Erro ao carregar')).finally(() => setLoading(false)) }, [])

  const handleAction = async (id, action) => {
    try {
      if (action === 'approve') { const u = await ongService.approve(id); setOngs(p => p.map(o => o.id === id ? u : o)); toast.success('Aprovada!') }
      else if (action === 'reject') { const u = await ongService.reject(id); setOngs(p => p.map(o => o.id === id ? u : o)); toast.success('Rejeitada.') }
      else if (action === 'delete') { await ongService.remove(id); setOngs(p => p.filter(o => o.id !== id)); toast.success('Removida.') }
    } catch (err) { toast.error(err.message) }
  }

  const filtered = ongs.filter(o => o.nome.toLowerCase().includes(search.toLowerCase()) || o.cidade.toLowerCase().includes(search.toLowerCase()))

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} className="text-[#4C8BF5]" /></div>

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900">ONGs ({ongs.length})</h1>
        <div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nome ou cidade..." className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#4C8BF5] w-64" /></div>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-100 bg-gray-50/50">
            <th className="text-left py-3 px-4 font-semibold text-gray-500 text-xs">ONG</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-500 text-xs">Cidade</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-500 text-xs">Categoria</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-500 text-xs">Status</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-500 text-xs">Ações</th>
          </tr></thead>
          <tbody>
            {filtered.map(ong => (
              <tr key={ong.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="py-3 px-4"><div className="flex items-center gap-3">{ong.foto && <img src={ong.foto} alt="" className="w-8 h-8 rounded-lg object-cover" />}<span className="font-medium text-gray-900">{ong.nome}</span></div></td>
                <td className="py-3 px-4 text-gray-600">{ong.cidade}</td>
                <td className="py-3 px-4"><span className={`text-[10px] px-2 py-0.5 rounded-full border ${getCategoriaStyle(ong.categoria)}`}>{ong.categoria}</span></td>
                <td className="py-3 px-4"><Badge status={ong.status}>{ong.status}</Badge></td>
                <td className="py-3 px-4"><div className="flex gap-1 justify-end">
                  <button onClick={() => navigate('/ongs/' + ong.id)} className="p-1.5 text-gray-400 hover:text-[#4C8BF5] hover:bg-blue-50 rounded-lg" title="Ver"><Eye size={14} /></button>
                  {ong.status !== 'aprovado' && <button onClick={() => handleAction(ong.id, 'approve')} className="p-1.5 text-gray-400 hover:text-green-500 hover:bg-green-50 rounded-lg" title="Aprovar"><CheckCircle2 size={14} /></button>}
                  {ong.status !== 'rejeitado' && <button onClick={() => handleAction(ong.id, 'reject')} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg" title="Rejeitar"><XCircle size={14} /></button>}
                  <button onClick={() => handleAction(ong.id, 'delete')} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg" title="Excluir"><Trash2 size={14} /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="text-center py-8 text-gray-400 text-sm">Nenhuma ONG encontrada.</p>}
      </div>
    </div>
  )
}
