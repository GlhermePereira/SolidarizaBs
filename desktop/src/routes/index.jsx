import { Routes, Route } from 'react-router-dom'
import LoginPage from '../pages/LoginPage'
import DashboardPage from '../pages/DashboardPage'
import PendentesPage from '../pages/PendentesPage'
import OngsPage from '../pages/OngsPage'
import OngDetalhePage from '../pages/OngDetalhePage'
import UsuariosPage from '../pages/UsuariosPage'
import RelatoriosPage from '../pages/RelatoriosPage'
import AdminRoute from './AdminRoute'
import AdminSidebar from '../components/layout/AdminSidebar'

function AdminLayout() {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <Routes>
          <Route index element={<DashboardPage />} />
          <Route path="pendentes" element={<PendentesPage />} />
          <Route path="ongs" element={<OngsPage />} />
          <Route path="ongs/:id" element={<OngDetalhePage />} />
          <Route path="usuarios" element={<UsuariosPage />} />
          <Route path="relatorios" element={<RelatoriosPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<AdminRoute />}>
        <Route path="/*" element={<AdminLayout />} />
      </Route>
    </Routes>
  )
}
