import { useEffect, useState } from 'react'
import { Building2, Clock, CheckCircle2, Users, DollarSign, TrendingUp } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import * as relatorioService from '../services/relatorioService'
import * as ongService from '../services/ongService'
import { formatCurrency } from '../utils/formatters'
import Spinner from '../components/ui/Spinner'
import Badge from '../components/ui/Badge'

export default function DashboardPage() {
  const [stats, setStats] = useState(null)
  const [pendentes, setPendentes] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    Promise.all([relatorioService.getDashboardStats(), ongService.getPending()])
      .then(([s, p]) => { setStats(s); setPendentes(p) })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} className="text-[#4C8BF5]" /></div>
  if (!stats) return <p className="text-gray-400">Erro ao carregar dados.</p>

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-extrabold text-gray-900 mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: Building2, label: 'ONGs Total', value: stats.totalOngs, color: 'text-[#4C8BF5]' },
          { icon: Clock, label: 'Pendentes', value: stats.pendentes, color: 'text-yellow-500' },
          { icon: CheckCircle2, label: 'Aprovadas', value: stats.aprovadas, color: 'text-green-500' },
          { icon: Users, label: 'Usuários', value: stats.totalUsers, color: 'text-purple-500' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5">
            <s.icon size={20} className={s.color + ' mb-3'} />
            <p className="text-2xl font-extrabold text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-gradient-to-br from-[#4C8BF5] to-blue-600 rounded-2xl p-6 text-white">
          <DollarSign size={24} className="mb-2 opacity-80" />
          <p className="text-3xl font-extrabold">{formatCurrency(stats.totalArrecadado)}</p>
          <p className="text-sm opacity-80 mt-1">Total arrecadado</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white">
          <TrendingUp size={24} className="mb-2 opacity-80" />
          <p className="text-3xl font-extrabold">{stats.campanhasAtivas}</p>
          <p className="text-sm opacity-80 mt-1">Campanhas ativas</p>
        </div>
      </div>
      {pendentes.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">ONGs aguardando aprovação</h2>
            <button onClick={() => navigate('/pendentes')} className="text-xs font-semibold text-[#4C8BF5] hover:underline">Ver todas ({pendentes.length})</button>
          </div>
          <div className="space-y-3">
            {pendentes.slice(0, 3).map((ong) => (
              <div key={ong.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                <div><p className="text-sm font-semibold text-gray-900">{ong.nome}</p><p className="text-xs text-gray-500">{ong.cidade} · {ong.categoria}</p></div>
                <Badge status="pendente">Pendente</Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
