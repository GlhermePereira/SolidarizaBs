import { useEffect } from 'react'
import { X } from 'lucide-react'
export default function Modal({ isOpen, onClose, title, children, wide }) {
  useEffect(() => { document.body.style.overflow = isOpen ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [isOpen])
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div className={`relative bg-white rounded-2xl shadow-2xl p-6 animate-fade-in ${wide ? 'w-full max-w-2xl' : 'w-full max-w-md'}`} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          {title && <h3 className="font-bold text-gray-900 text-lg">{title}</h3>}
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  )
}
