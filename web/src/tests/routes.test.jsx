/**
 * TESTES — Frontend (Web): Guards de Rota
 * Ferramenta: Vitest + React Testing Library
 */

import { describe, test, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'

import PrivateRoute from '../../src/routes/PrivateRoute'
import OngRoute    from '../../src/routes/OngRoute'
import AdminRoute  from '../../src/routes/AdminRoute'

// ─── Mock do hook useAuth ─────────────────────────────────────────────────────
vi.mock('../../src/hooks/useAuth', () => ({
  useAuth: vi.fn(),
}))

import { useAuth } from '../../src/hooks/useAuth'

// ─── Componentes fictícios ────────────────────────────────────────────────────
const PaginaProtegida = () => <div>Página Protegida</div>
const PaginaLogin     = () => <div>Página de Login</div>
const PaginaHome      = () => <div>Página Home</div>   // OngRoute/AdminRoute redirecionam p/ "/"
const PaginaOng       = () => <div>Dashboard ONG</div>
const PaginaAdmin     = () => <div>Painel Admin</div>

// ─── Helper de renderização ───────────────────────────────────────────────────
function renderRota(Guard, Pagina, rota = '/protegida') {
  return render(
    <MemoryRouter initialEntries={[rota]}>
      <Routes>
        <Route path="/"       element={<PaginaHome />} />
        <Route path="/login"  element={<PaginaLogin />} />
        {/* Guard envolve a rota protegida via Outlet */}
        <Route element={<Guard />}>
          <Route path="/protegida" element={<Pagina />} />
        </Route>
      </Routes>
    </MemoryRouter>
  )
}

// ─── PrivateRoute ─────────────────────────────────────────────────────────────
// Verifica isLogged → redireciona para /login se false
describe('PrivateRoute', () => {
  beforeEach(() => vi.clearAllMocks())

  test('exibe o conteúdo quando usuário está logado', () => {
    useAuth.mockReturnValue({ isLogged: true, user: { tipo: 'doador' }, isOng: false, isAdmin: false })

    renderRota(PrivateRoute, PaginaProtegida)
    expect(screen.getByText('Página Protegida')).toBeInTheDocument()
  })

  test('redireciona para /login quando não há usuário', () => {
    useAuth.mockReturnValue({ isLogged: false, user: null, isOng: false, isAdmin: false })

    renderRota(PrivateRoute, PaginaProtegida)
    expect(screen.getByText('Página de Login')).toBeInTheDocument()
    expect(screen.queryByText('Página Protegida')).not.toBeInTheDocument()
  })

  test('não renderiza nada enquanto carrega (loading)', () => {
    useAuth.mockReturnValue({ isLogged: false, user: null, isOng: false, isAdmin: false, loading: true })

    renderRota(PrivateRoute, PaginaProtegida)
    expect(screen.queryByText('Página Protegida')).not.toBeInTheDocument()
  })
})

// ─── OngRoute ─────────────────────────────────────────────────────────────────
// Verifica isLogged → /login | isOng → "/" | ok → Outlet
describe('OngRoute', () => {
  beforeEach(() => vi.clearAllMocks())

  test('exibe página para usuário com tipo "ong"', () => {
    useAuth.mockReturnValue({ isLogged: true, isOng: true, isAdmin: false })

    renderRota(OngRoute, PaginaOng)
    expect(screen.getByText('Dashboard ONG')).toBeInTheDocument()
  })

  test('redireciona doador para / (acesso negado)', () => {
    useAuth.mockReturnValue({ isLogged: true, isOng: false, isAdmin: false })

    renderRota(OngRoute, PaginaOng)
    expect(screen.queryByText('Dashboard ONG')).not.toBeInTheDocument()
    expect(screen.getByText('Página Home')).toBeInTheDocument()
  })

  test('redireciona admin para / (rota exclusiva de ONG)', () => {
    useAuth.mockReturnValue({ isLogged: true, isOng: false, isAdmin: true })

    renderRota(OngRoute, PaginaOng)
    expect(screen.queryByText('Dashboard ONG')).not.toBeInTheDocument()
    expect(screen.getByText('Página Home')).toBeInTheDocument()
  })

  test('redireciona usuário não autenticado para /login', () => {
    useAuth.mockReturnValue({ isLogged: false, isOng: false, isAdmin: false })

    renderRota(OngRoute, PaginaOng)
    expect(screen.getByText('Página de Login')).toBeInTheDocument()
  })
})

// ─── AdminRoute ───────────────────────────────────────────────────────────────
// Verifica isLogged → /login | isAdmin → "/" | ok → Outlet
describe('AdminRoute', () => {
  beforeEach(() => vi.clearAllMocks())

  test('exibe página para usuário com tipo "admin"', () => {
    useAuth.mockReturnValue({ isLogged: true, isOng: false, isAdmin: true })

    renderRota(AdminRoute, PaginaAdmin)
    expect(screen.getByText('Painel Admin')).toBeInTheDocument()
  })

  test('redireciona ONG para / (acesso negado)', () => {
    useAuth.mockReturnValue({ isLogged: true, isOng: true, isAdmin: false })

    renderRota(AdminRoute, PaginaAdmin)
    expect(screen.queryByText('Painel Admin')).not.toBeInTheDocument()
    expect(screen.getByText('Página Home')).toBeInTheDocument()
  })

  test('redireciona doador para / (acesso negado)', () => {
    useAuth.mockReturnValue({ isLogged: true, isOng: false, isAdmin: false })

    renderRota(AdminRoute, PaginaAdmin)
    expect(screen.queryByText('Painel Admin')).not.toBeInTheDocument()
    expect(screen.getByText('Página Home')).toBeInTheDocument()
  })

  test('redireciona usuário não autenticado para /login', () => {
    useAuth.mockReturnValue({ isLogged: false, isOng: false, isAdmin: false })

    renderRota(AdminRoute, PaginaAdmin)
    expect(screen.getByText('Página de Login')).toBeInTheDocument()
  })
})
