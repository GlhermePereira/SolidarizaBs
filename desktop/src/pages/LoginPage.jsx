import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Shield } from 'lucide-react'
import toast from 'react-hot-toast'
import { loginSchema } from '../schemas/loginSchema'
import { useAuth } from '../hooks/useAuth'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import logoSvg from '../assets/logo.svg'

export default function LoginPage() {
  const { login, isLoading, isLogged } = useAuth()
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(loginSchema) })

  useEffect(() => { if (isLogged) navigate('/', { replace: true }) }, [isLogged, navigate])

  const onSubmit = async (data) => {
    const result = await login(data.email, data.senha)
    if (result.success) { toast.success('Bem-vindo, administrador!'); navigate('/') }
    else toast.error(result.error)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <img src={logoSvg} alt="Logo" className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-2xl font-extrabold text-gray-900">Solidariza<span className="text-[#4C8BF5]">BS</span></h1>
          <div className="flex items-center justify-center gap-1.5 mt-2"><Shield size={14} className="text-[#4C8BF5]" /><p className="text-sm text-gray-500 font-medium">Painel Administrativo</p></div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
          <h2 className="font-bold text-gray-900 text-lg mb-6">Entrar</h2>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Input label="E-mail" type="email" placeholder="admin@solidarizabs.com" {...register('email')} error={errors.email?.message} />
            <Input label="Senha" type="password" placeholder="••••••••" {...register('senha')} error={errors.senha?.message} />
            <Button type="submit" loading={isLoading} className="w-full" size="lg">Entrar</Button>
          </form>
          <p className="text-center text-[10px] text-gray-400 mt-6">Acesso restrito a administradores</p>
        </div>
      </div>
    </div>
  )
}
