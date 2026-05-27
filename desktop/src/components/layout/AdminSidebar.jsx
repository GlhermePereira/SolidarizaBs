import { NavLink, useNavigate } from 'react-router-dom'
import { BarChart3, Clock, Building2, Users, Layers, LogOut } from 'lucide-react'
import clsx from 'clsx'
import { useAuth } from '../../hooks/useAuth'
import { getInitials } from '../../utils/helpers'
import logoSvg from '../../assets/logo.svg'

const links = [
  { to: '/', icon: BarChart3, label: 'Dashboard', end: true },
  { to: '/pendentes', icon: Clock, label: 'Pendentes' },
  { to: '/ongs', icon: Building2, label: 'ONGs' },
  { to: '/usuarios', icon: Users, label: 'Usuários' },
  { to: '/relatorios', icon: Layers, label: 'Relatórios' },
]

export default function AdminSidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-100 flex flex-col z-40">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <img src={logoSvg} alt="Logo" className="w-8 h-8" />
          <div>
            <h1 className="font-extrabold text-base text-gray-900 leading-tight">Solidariza<span className="text-[#4C8BF5]">BS</span></h1>
            <p className="text-[9px] text-gray-400 font-medium tracking-wide uppercase">Administração</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end}
            className={({ isActive }) => clsx('flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all', isActive ? 'bg-[#4C8BF5] text-white shadow-md shadow-blue-200' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900')}>
            <link.icon size={18} />{link.label}
          </NavLink>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-gray-100">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-[#4C8BF5] text-white flex items-center justify-center text-xs font-bold">{user ? getInitials(user.nome) : 'A'}</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{user?.nome}</p>
            <p className="text-[10px] text-gray-400 truncate">{user?.email}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-2.5 text-red-500 font-semibold text-xs bg-red-50 rounded-xl hover:bg-red-100 transition-colors"><LogOut size={14} /> Sair</button>
      </div>
    </aside>
  )
}
