import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Pencil, Trash2, Loader2, Search, ImagePlus, X, Package } from 'lucide-react'
import { useState, useRef } from 'react'
import toast from 'react-hot-toast'
import { Header } from '@/components/layout/Header'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { productApi, categoryApi } from '@/services/api'
import { formatCurrency } from '@/utils/helpers'

const emptyForm = { name: '', description: '', price: '', quantity: '', category_id: '' }

export default function ProductsPage() {
  const qc = useQueryClient()
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState<{ open: boolean; edit?: any }>({ open: false })
  const [form, setForm] = useState(emptyForm)
  const [imageModal, setImageModal] = useState<{ open: boolean; productId?: number; images?: any[] }>({ open: false })
  const fileRef = useRef<HTMLInputElement>(null)

  const { data: products = [], isLoading } = useQuery({ queryKey: ['my-products'], queryFn: productApi.getAll })
  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: categoryApi.getAll })

  const create = useMutation({
    mutationFn: productApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['my-products'] }); toast.success('Mahsulot yaratildi!'); closeModal() },
  })
  const update = useMutation({
    mutationFn: ({ id, data }: any) => productApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['my-products'] }); toast.success('Yangilandi!'); closeModal() },
  })
  const remove = useMutation({
    mutationFn: productApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['my-products'] }); toast.success("O'chirildi") },
  })
  const addImage = useMutation({
    mutationFn: ({ id, file }: { id: number; file: File }) => productApi.addImage(id, file),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['my-products'] }); toast.success("Rasm qo'shildi") },
  })
  const removeImage = useMutation({
    mutationFn: productApi.removeImage,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['my-products'] }); toast.success("Rasm o'chirildi") },
  })

  const closeModal = () => { setModal({ open: false }); setForm(emptyForm) }
  const openCreate = () => { setForm(emptyForm); setModal({ open: true }) }
  const openEdit = (p: any) => {
    setForm({ name: p.name, description: p.description || '', price: String(p.price), quantity: String(p.quantity), category_id: String(p.category_id) })
    setModal({ open: true, edit: p })
  }
  const f = (k: string) => (e: any) => setForm(p => ({ ...p, [k]: e.target.value }))

  const handleSave = () => {
    if (!form.name || !form.price || !form.quantity || !form.category_id) return toast.error("Barcha majburiy maydonlarni to'ldiring")
    const data = { ...form, price: parseFloat(form.price), quantity: parseInt(form.quantity), category_id: parseInt(form.category_id) }
    if (modal.edit) update.mutate({ id: Number(modal.edit.id), data })
    else create.mutate(data)
  }

  const filtered = products.filter((p: any) => p.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="flex-1">
      <Header
        title="Mahsulotlarim"
        subtitle={`${products.length} ta mahsulot`}
        action={<Button icon={<Plus size={14} />} onClick={openCreate}>Yangi mahsulot</Button>}
      />

      <div className="p-6">
        <div className="mb-4">
          <div className="relative max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
            <input
              placeholder="Mahsulot qidirish..."
              className="w-full bg-white border border-surface-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20"><Loader2 size={28} className="animate-spin text-accent-500" /></div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center py-20 text-surface-400">
            <Package size={40} className="mb-3 opacity-30" />
            <p className="text-sm">Mahsulot topilmadi</p>
            <Button className="mt-4" size="sm" variant="secondary" icon={<Plus size={13} />} onClick={openCreate}>Birinchi mahsulotni qo'shing</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((p: any) => (
              <div key={p.id} className="card card-hover overflow-hidden group">
                <div
                  className="h-40 bg-surface-50 relative cursor-pointer"
                  onClick={() => setImageModal({ open: true, productId: Number(p.id), images: p.images || [] })}
                >
                  {p.images?.[0] ? (
                    <img src={p.images[0].image_url} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-surface-300">
                      <Package size={28} />
                      <span className="text-xs">Rasm qo'shing</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="bg-white rounded-lg px-3 py-1.5 text-xs font-medium text-surface-700 shadow-sm flex items-center gap-1.5">
                      <ImagePlus size={13} /> Rasmlar
                    </div>
                  </div>
                  {p.images?.length > 0 && (
                    <span className="absolute top-2 right-2 bg-black/50 text-white text-xs px-1.5 py-0.5 rounded-full">
                      {p.images.length}
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-sm font-semibold text-surface-900 line-clamp-1">{p.name}</h3>
                    <div className="flex gap-1 flex-shrink-0">
                      <button className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-surface-700 transition-colors" onClick={() => openEdit(p)}>
                        <Pencil size={13} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-red-50 text-surface-400 hover:text-red-500 transition-colors" onClick={() => remove.mutate(Number(p.id))}>
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-surface-400 line-clamp-2 mb-3">{p.description || 'Tavsif yo\'q'}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-accent-600">{formatCurrency(p.price)}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${p.quantity < 5 ? 'bg-red-50 text-red-600' : 'bg-surface-100 text-surface-500'}`}>
                      {p.quantity} dona
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="text-xs text-surface-400 bg-surface-50 px-2 py-0.5 rounded-full border border-surface-100">
                      {p.category?.name}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <Modal open={modal.open} onClose={closeModal} title={modal.edit ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot'} size="lg">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <Input label="Mahsulot nomi *" placeholder="iPhone 15 Pro Max" value={form.name} onChange={f('name')} />
          </div>
          <Input label="Narx (so'm) *" type="number" placeholder="500000" value={form.price} onChange={f('price')} />
          <Input label="Miqdor *" type="number" placeholder="10" value={form.quantity} onChange={f('quantity')} />
          <div className="col-span-2 space-y-1">
            <label className="block text-sm font-medium text-surface-700">Kategoriya *</label>
            <select
              className="w-full bg-white border border-surface-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500"
              value={form.category_id}
              onChange={e => setForm(p => ({ ...p, category_id: e.target.value }))}
            >
              <option value="">Kategoriya tanlang</option>
              {categories.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="col-span-2 space-y-1">
            <label className="block text-sm font-medium text-surface-700">Tavsif</label>
            <textarea
              className="w-full bg-white border border-surface-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 resize-none"
              rows={3}
              placeholder="Mahsulot haqida..."
              value={form.description}
              onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
            />
          </div>
          <Button variant="secondary" className="col-span-1" onClick={closeModal}>Bekor</Button>
          <Button className="col-span-1" loading={create.isPending || update.isPending} onClick={handleSave}>
            {modal.edit ? 'Saqlash' : 'Yaratish'}
          </Button>
        </div>
      </Modal>

      {/* Image Modal */}
      <Modal
        open={imageModal.open}
        onClose={() => setImageModal({ open: false })}
        title="Mahsulot rasmlari"
        size="md"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {(imageModal.images || []).map((img: any) => (
              <div key={img.id} className="relative group rounded-xl overflow-hidden bg-surface-50 aspect-square">
                <img src={img.image_url} alt="" className="w-full h-full object-cover" />
                <button
                  className="absolute top-1.5 right-1.5 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => removeImage.mutate(Number(img.id))}
                >
                  <X size={10} />
                </button>
              </div>
            ))}
            <button
              className="aspect-square rounded-xl border-2 border-dashed border-surface-200 hover:border-accent-400 flex flex-col items-center justify-center gap-2 text-surface-400 hover:text-accent-500 transition-colors"
              onClick={() => fileRef.current?.click()}
            >
              <ImagePlus size={20} />
              <span className="text-xs">Rasm qo'shish</span>
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={e => {
              const file = e.target.files?.[0]
              if (file && imageModal.productId) {
                addImage.mutate({ id: imageModal.productId, file })
                e.target.value = ''
              }
            }}
          />
        </div>
      </Modal>
    </div>
  )
}