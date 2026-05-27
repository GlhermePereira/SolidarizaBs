import { useEffect, useState } from 'react'
import { CheckCircle2, XCircle, Eye } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import * as ongService from '../services/ongService'
import Button from '../components/ui/Button'
import Spinner from '../components/ui/Spinner'

export default function PendentesPage() {
  const [pendentes, setPendentes] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => { ongService.getPending().then(setPendentes).catch(() => toast.error('Erro ao carregar')).finally(() => setLoading(false)) }, [])

  const handleAction = async (id, action) => {
    try {
      if (action === 'approve') await ongService.approve(id); else await ongService.reject(id)
      setPendentes(prev => prev.filter(o => o.id !== id))
      toast.success(action === 'approve' ? 'ONG aprovada!' : 'ONG rejeitada.')
    } catch (err) { toast.error(err.message) }
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} className="text-[#4C8BF5]" /></div>

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-extrabold text-gray-900 mb-6">ONGs Pendentes</h1>
      {pendentes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <CheckCircle2 size={48} className="mx-auto text-green-300 mb-3" />
          <p className="text-gray-500 font-medium">Nenhuma ONG pendente!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pendentes.map(ong => (
            <div key={ong.id} className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">{ong.nome}</h3>
                  <p className="text-sm text-gray-500 mt-1">{ong.cidade} · {ong.categoria} · CNPJ: {ong.cnpj}</p>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">{ong.descricao}</p>
                  <div className="flex gap-2 mt-2 text-xs text-gray-500">{ong.email && <span>{ong.email}</span>}{ong.telefone && <span>· {ong.telefone}</span>}</div>
                </div>
                {ong.foto && <img src={ong.foto} alt={ong.nome} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />}
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                <Button size="sm" variant="ghost" onClick={() => navigate('/ongs/' + ong.id)}><Eye size={14} /> Ver detalhes</Button>
                <div className="flex-1" />
                <Button size="sm" variant="success" onClick={() => handleAction(ong.id, 'approve')}><CheckCircle2 size={14} /> Aprovar</Button>
                <Button size="sm" variant="danger" onClick={() => handleAction(ong.id, 'reject')}><XCircle size={14} /> Rejeitar</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
