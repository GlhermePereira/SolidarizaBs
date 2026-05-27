import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, XCircle, Mail, MapPin, Phone, Building2 } from 'lucide-react'
import toast from 'react-hot-toast'
import * as ongService from '../services/ongService'
import { getCategoriaStyle, pct } from '../utils/helpers'
import { formatDate, formatCurrency } from '../utils/formatters'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'
import Spinner from '../components/ui/Spinner'

export default function OngDetalhePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [ong, setOng] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { ongService.getById(id).then(setOng).catch(() => toast.error('ONG não encontrada')).finally(() => setLoading(false)) }, [id])

  const handleAction = async (action) => {
    try { const u = action === 'approve' ? await ongService.approve(ong.id) : await ongService.reject(ong.id); setOng(u); toast.success(action === 'approve' ? 'Aprovada!' : 'Rejeitada.') }
    catch (err) { toast.error(err.message) }
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} className="text-[#4C8BF5]" /></div>
  if (!ong) return <p className="text-gray-400">ONG não encontrada.</p>

  const campanhas = ong.campanhas || []

  return (
    <div className="animate-fade-in">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6"><ArrowLeft size={16} /> Voltar</button>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-6">
        {ong.foto && <div className="h-48 overflow-hidden"><img src={ong.foto} alt={ong.nome} className="w-full h-full object-cover" /></div>}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900">{ong.nome}</h1>
              <p className="text-sm text-gray-500 mt-1">Fundada em {formatDate(ong.criadoEm)} · CNPJ: {ong.cnpj}</p>
              <div className="flex gap-2 mt-2"><span className={`text-xs px-2.5 py-0.5 rounded-full border ${getCategoriaStyle(ong.categoria)}`}>{ong.categoria}</span><Badge status={ong.status}>{ong.status}</Badge></div>
            </div>
            {ong.status === 'pendente' && <div className="flex gap-2"><Button size="sm" variant="success" onClick={() => handleAction('approve')}><CheckCircle2 size={14} /> Aprovar</Button><Button size="sm" variant="danger" onClick={() => handleAction('reject')}><XCircle size={14} /> Rejeitar</Button></div>}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6"><h2 className="font-bold text-gray-900 mb-3">Sobre</h2><p className="text-gray-600 text-sm leading-relaxed">{ong.descricao}</p></div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-bold text-gray-900 mb-3">Informações</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-center gap-3"><Building2 size={16} className="text-gray-400" /> {ong.cidade}</div>
            <div className="flex items-center gap-3"><MapPin size={16} className="text-gray-400" /> {ong.endereco}</div>
            <div className="flex items-center gap-3"><Mail size={16} className="text-gray-400" /> {ong.email}</div>
            {ong.telefone && <div className="flex items-center gap-3"><Phone size={16} className="text-gray-400" /> {ong.telefone}</div>}
            <div className="text-xs text-gray-400">Chave Pix ({ong.pixTipo}): {ong.pixChave}</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:col-span-2">
          <h2 className="font-bold text-gray-900 mb-4">Campanhas ({campanhas.length})</h2>
          {campanhas.length === 0 ? <p className="text-gray-400 text-sm">Nenhuma campanha.</p> : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {campanhas.map(c => (
                <div key={c.id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-1"><h3 className="text-sm font-bold text-gray-900">{c.titulo}</h3><Badge className={c.ativa ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'}>{c.ativa ? 'Ativa' : 'Encerrada'}</Badge></div>
                  <p className="text-xs text-gray-500 line-clamp-2 mb-2">{c.descricao}</p>
                  <ProgressBar value={Number(c.arrecadado)} max={Number(c.meta)} />
                  <p className="text-[10px] text-gray-400 mt-1">{formatCurrency(Number(c.arrecadado))} / {formatCurrency(Number(c.meta))} ({pct(Number(c.arrecadado), Number(c.meta))}%)</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
