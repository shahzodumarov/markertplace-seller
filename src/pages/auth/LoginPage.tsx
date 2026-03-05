import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { Store, Mail, Lock, LogIn, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { authApi } from '@/services/api'
import { useAuthStore } from '@/store/auth.store'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export default function LoginPage() {
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()
  const [form, setForm] = useState({ email: '', password: '' })

  const { mutate, isPending } = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => { setAuth(data.access_token, data.user); toast.success('Xush kelibsiz!'); navigate('/dashboard') },
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface-50 via-orange-50/30 to-surface-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-400 to-accent-600 shadow-xl shadow-accent-500/25 mb-4">
            <Store size={26} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-surface-900">Seller Panel</h1>
          <p className="text-sm text-surface-500 mt-1">Hisobingizga kiring</p>
        </div>

        <div className="card p-6 space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="seller@example.com"
            icon={<Mail size={15} />}
            value={form.email}
            onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
          />
          <Input
            label="Parol"
            type="password"
            placeholder="••••••••"
            icon={<Lock size={15} />}
            value={form.password}
            onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
            onKeyDown={e => e.key === 'Enter' && mutate(form)}
          />
          <Button className="w-full" size="lg" loading={isPending} icon={<LogIn size={15} />} onClick={() => mutate(form)}>
            Kirish
          </Button>
        </div>

        <p className="text-center text-sm text-surface-500 mt-4">
          Hisobingiz yo'qmi?{' '}
          <Link to="/register" className="text-accent-500 font-medium hover:text-accent-600 inline-flex items-center gap-1">
            Ro'yxatdan o'ting <ArrowRight size={13} />
          </Link>
        </p>
      </div>
    </div>
  )
}