import { useEffect, useState } from 'react'
import * as relatorioService from '../services/relatorioService'
import { formatCurrency } from '../utils/formatters'
import { getCategoriaStyle } from '../utils/helpers'
import { CATEGORIAS } from '../utils/constants'
import ProgressBar from '../components/ui/ProgressBar'
import Spinner from '../components/ui/Spinner'

export default function RelatoriosPage() {
  const [ranking, setRanking] = useState([])
  const [porCidade, setPorCidade] = useState([])
  const [porCategoria, setPorCategoria] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([relatorioService.getCampanhasRanking(), relatorioService.getOngsPorCidade(), relatorioService.getOngsPorCategoria()])
      .then(([r, c, cat]) => { setRanking(r); setPorCidade(c); setPorCategoria(cat) })
      .catch(console.error).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} className="text-[#4C8BF5]" /></div>

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-extrabold text-gray-900 mb-6">Relatórios</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-bold text-gray-900 mb-4">Campanhas por arrecadação</h2>
          <div className="space-y-3">
            {ranking.map((c, i) => (
              <div key={c.id} className="flex items-start gap-3">
                <span className="w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center text-[10px] font-bold text-[#4C8BF5] flex-shrink-0 mt-0.5">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1"><div><p className="text-sm font-bold text-gray-900">{c.titulo}</p><p className="text-[10px] text-gray-500">{c.ongNome}</p></div><span className="text-sm font-bold text-[#4C8BF5]">{formatCurrency(Number(c.arrecadado))}</span></div>
                  <ProgressBar value={Number(c.arrecadado)} max={Number(c.meta)} />
                </div>
              </div>
            ))}
            {ranking.length === 0 && <p className="text-gray-400 text-sm">Sem dados.</p>}
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-4">ONGs por cidade</h2>
            <div className="space-y-2">{porCidade.map(({ cidade, count }) => (<div key={cidade} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"><span className="text-sm font-medium text-gray-900">{cidade}</span><span className="text-xs font-bold bg-blue-50 text-[#4C8BF5] px-2.5 py-0.5 rounded-full">{count}</span></div>))}</div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-4">ONGs por categoria</h2>
            <div className="space-y-2">{porCategoria.map(({ categoria, count }) => { const cat = CATEGORIAS.find(c => c.nome === categoria); return (<div key={categoria} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${cat?.cor || getCategoriaStyle(categoria)}`}>{categoria}</span><span className="text-xs font-bold text-gray-600">{count}</span></div>) })}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
