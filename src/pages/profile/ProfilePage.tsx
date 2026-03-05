import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, useEffect } from 'react'
import { Loader2, User, Mail, Phone, Building2, MapPin, Lock, Save, Hash } from 'lucide-react'
import toast from 'react-hot-toast'
import { Header } from '@/components/layout/Header'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { sellerApi } from '@/services/api'
import { formatDate } from '@/utils/helpers'

export default function ProfilePage() {
  const qc = useQueryClient()
  const { data: profile, isLoading } = useQuery({ queryKey: ['seller-profile'], queryFn: sellerApi.getProfile })
  const [form, setForm] = useState<any>({})
  const [pwForm, setPwForm] = useState({ password: '', confirm: '' })

  useEffect(() => {
    if (profile) setForm({
      full_name: profile.full_name,
      email: profile.email,
      phone_number: profile.phone_number,
      company_name: profile.company_name,
      address: profile.address,
      e_imzo: profile.e_imzo || '',
    })
  }, [profile])

  const update = useMutation({
    mutationFn: sellerApi.updateProfile,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['seller-profile'] }); toast.success('Profil yangilandi!') },
  })

  const changePassword = useMutation({
    mutationFn: () => sellerApi.updateProfile({ password: pwForm.password }),
    onSuccess: () => { toast.success('Parol yangilandi!'); setPwForm({ password: '', confirm: '' }) },
  })

  const f = (k: string) => (e: any) => setForm((p: any) => ({ ...p, [k]: e.target.value }))

  if (isLoading) return (
    <div className="flex-1 flex items-center justify-center">
      <Loader2 size={28} className="animate-spin text-accent-500" />
    </div>
  )

  return (
    <div className="flex-1">
      <Header title="Profil sozlamalari" subtitle="Kompaniya ma'lumotlaringizni boshqaring" />
      <div className="p-6 max-w-2xl space-y-6">

        {/* Status info */}
        <div className={`card p-4 flex items-center gap-3 ${profile?.is_active ? 'border-emerald-200 bg-emerald-50/50' : 'border-amber-200 bg-amber-50/50'}`}>
          <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${profile?.is_active ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
          <div>
            <p className={`text-sm font-medium ${profile?.is_active ? 'text-emerald-800' : 'text-amber-800'}`}>
              {profile?.is_active ? "Hisobingiz faol — mahsulot qo'shishingiz mumkin" : 'Hisobingiz admin tomonidan tasdiqlanmagan'}
            </p>
            <p className="text-xs text-surface-500 mt-0.5">Ro'yxatdan o'tgan: {profile?.createdAt ? formatDate(profile.createdAt) : '—'}</p>
          </div>
        </div>

        {/* Profile form */}
        <div className="card p-6 space-y-5">
          <h2 className="text-sm font-semibold text-surface-900 flex items-center gap-2">
            <User size={15} className="text-accent-500" />
            Shaxsiy ma'lumotlar
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <Input label="To'liq ism" icon={<User size={14} />} value={form.full_name || ''} onChange={f('full_name')} />
            <Input label="Email" type="email" icon={<Mail size={14} />} value={form.email || ''} onChange={f('email')} />
            <Input label="Telefon" icon={<Phone size={14} />} value={form.phone_number || ''} onChange={f('phone_number')} />
            <Input label="Manzil" icon={<MapPin size={14} />} value={form.address || ''} onChange={f('address')} />
          </div>
        </div>

        {/* Company info */}
        <div className="card p-6 space-y-5">
          <h2 className="text-sm font-semibold text-surface-900 flex items-center gap-2">
            <Building2 size={15} className="text-accent-500" />
            Kompaniya ma'lumotlari
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Kompaniya nomi" icon={<Building2 size={14} />} value={form.company_name || ''} onChange={f('company_name')} />
            <div className="space-y-1">
              <label className="block text-sm font-medium text-surface-700">STIR raqami</label>
              <div className="flex items-center gap-2 px-3.5 py-2.5 bg-surface-50 border border-surface-200 rounded-xl">
                <Hash size={14} className="text-surface-400" />
                <span className="text-sm text-surface-600 font-mono">{profile?.company_stir}</span>
                <span className="ml-auto text-xs text-surface-400">O'zgartirib bo'lmaydi</span>
              </div>
            </div>
            <div className="col-span-2">
              <Input label="E-Imzo" icon={<Hash size={14} />} value={form.e_imzo || ''} onChange={f('e_imzo')} hint="Ixtiyoriy" />
            </div>
          </div>
          <Button icon={<Save size={14} />} loading={update.isPending} onClick={() => update.mutate(form)}>
            O'zgarishlarni saqlash
          </Button>
        </div>

        {/* Password change */}
        <div className="card p-6 space-y-5">
          <h2 className="text-sm font-semibold text-surface-900 flex items-center gap-2">
            <Lock size={15} className="text-accent-500" />
            Parolni o'zgartirish
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Yangi parol"
              type="password"
              placeholder="Min. 6 ta belgi"
              icon={<Lock size={14} />}
              value={pwForm.password}
              onChange={e => setPwForm(p => ({ ...p, password: e.target.value }))}
            />
            <Input
              label="Parolni tasdiqlang"
              type="password"
              placeholder="Qayta kiriting"
              icon={<Lock size={14} />}
              value={pwForm.confirm}
              onChange={e => setPwForm(p => ({ ...p, confirm: e.target.value }))}
              error={pwForm.confirm && pwForm.confirm !== pwForm.password ? "Parollar mos kelmaydi" : undefined}
            />
          </div>
          <Button
            variant="secondary"
            icon={<Lock size={14} />}
            loading={changePassword.isPending}
            disabled={!pwForm.password || pwForm.password !== pwForm.confirm}
            onClick={() => changePassword.mutate()}
          >
            Parolni yangilash
          </Button>
        </div>
      </div>
    </div>
  )
}