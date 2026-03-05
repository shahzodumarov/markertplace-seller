import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { Store, Mail, Lock, User, Phone, Building2, Hash, MapPin, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import { authApi } from '@/services/api'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    full_name: '', email: '', phone_number: '', password: '',
    company_name: '', company_stir: '', address: '',
  })

  const { mutate, isPending } = useMutation({
    mutationFn: authApi.register,
    onSuccess: () => {
      toast.success("Ro'yxatdan o'tdingiz! Admin tasdiqlashini kuting.")
      navigate('/login')
    },
  })

  const f = (k: string) => (e: any) => setForm(p => ({ ...p, [k]: e.target.value }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface-50 via-orange-50/30 to-surface-100 flex items-center justify-center p-4 py-8">
      <div className="w-full max-w-lg">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-400 to-accent-600 shadow-lg shadow-accent-500/25 mb-3">
            <Store size={22} className="text-white" />
          </div>
          <h1 className="text-xl font-bold text-surface-900">Seller bo'ling</h1>
          <p className="text-sm text-surface-500 mt-1">Ma'lumotlaringizni kiriting</p>
        </div>

        <div className="card p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="To'liq ism" placeholder="Sardor Aliyev" icon={<User size={14} />} value={form.full_name} onChange={f('full_name')} />
            <Input label="Email" type="email" placeholder="info@company.uz" icon={<Mail size={14} />} value={form.email} onChange={f('email')} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Telefon" placeholder="+998901234567" icon={<Phone size={14} />} value={form.phone_number} onChange={f('phone_number')} />
            <Input label="Parol" type="password" placeholder="Min. 6 ta belgi" icon={<Lock size={14} />} value={form.password} onChange={f('password')} />
          </div>
          <div className="border-t border-surface-100 pt-4 space-y-4">
            <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider">Kompaniya ma'lumotlari</p>
            <Input label="Kompaniya nomi" placeholder="Sardor Trade LLC" icon={<Building2 size={14} />} value={form.company_name} onChange={f('company_name')} />
            <div className="grid grid-cols-2 gap-4">
              <Input label="STIR raqami" placeholder="123456789" icon={<Hash size={14} />} value={form.company_stir} onChange={f('company_stir')} />
              <Input label="Manzil" placeholder="Toshkent, ..." icon={<MapPin size={14} />} value={form.address} onChange={f('address')} />
            </div>
          </div>
          <Button className="w-full" size="lg" loading={isPending} onClick={() => mutate(form)}>
            Ariza yuborish
          </Button>
          <p className="text-xs text-surface-400 text-center">
            Admin arizangizni ko'rib chiqib, hisobingizni faollashtiradi
          </p>
        </div>

        <p className="text-center text-sm text-surface-500 mt-4">
          <Link to="/login" className="text-accent-500 font-medium hover:text-accent-600 inline-flex items-center gap-1">
            <ArrowLeft size={13} /> Kirish sahifasiga qaytish
          </Link>
        </p>
      </div>
    </div>
  )
}