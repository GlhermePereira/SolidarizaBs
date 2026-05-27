import clsx from 'clsx'
const statusMap = { aprovado: 'bg-green-100 text-green-700 border-green-200', pendente: 'bg-yellow-100 text-yellow-700 border-yellow-200', rejeitado: 'bg-red-100 text-red-700 border-red-200' }
export default function Badge({ children, className, status }) {
  return <span className={clsx('inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full border', status && statusMap[status], className)}>{children}</span>
}
