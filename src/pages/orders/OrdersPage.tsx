import { useQuery } from '@tanstack/react-query'
import { Loader2, Search, Package, User, Phone } from 'lucide-react'
import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Badge } from '@/components/ui/Badge'
import { sellerApi } from '@/services/api'
import { formatDateTime, formatCurrency, ORDER_STATUS_MAP } from '@/utils/helpers'

export default function OrdersPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const { data: orderItems = [], isLoading } = useQuery({ queryKey: ['seller-orders'], queryFn: sellerApi.getOrders })

  const filtered = orderItems.filter((item: any) => {
    const matchSearch = item.product?.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.order?.customer?.full_name?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter ? item.order?.status === statusFilter : true
    return matchSearch && matchStatus
  })

  const statuses = Object.keys(ORDER_STATUS_MAP)

  return (
    <div className="flex-1">
      <Header title="Buyurtmalar" subtitle={`${orderItems.length} ta buyurtma elementi`} />
      <div className="p-6 space-y-4">

        {/* Summary cards */}
        <div className="grid grid-cols-5 gap-3">
          {statuses.map(s => {
            const count = orderItems.filter((i: any) => i.order?.status === s).length
            const { label, cls } = ORDER_STATUS_MAP[s]
            return (
              <button
                key={s}
                onClick={() => setStatusFilter(statusFilter === s ? '' : s)}
                className={`p-3 rounded-xl border text-center transition-all ${statusFilter === s ? cls + ' ring-2 ring-offset-1 ring-current' : 'bg-white border-surface-200 hover:border-surface-300'}`}
              >
                <p className={`text-xl font-bold ${statusFilter === s ? '' : 'text-surface-900'}`}>{count}</p>
                <p className={`text-xs mt-0.5 ${statusFilter === s ? '' : 'text-surface-500'}`}>{label}</p>
              </button>
            )
          })}
        </div>

        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-surface-100">
            <div className="relative max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
              <input
                placeholder="Mahsulot yoki mijoz nomi..."
                className="w-full bg-surface-50 border border-surface-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-20"><Loader2 size={28} className="animate-spin text-accent-500" /></div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-surface-400">
              <Package size={36} className="mb-2 opacity-30" />
              <p className="text-sm">Buyurtma topilmadi</p>
            </div>
          ) : (
            <div className="divide-y divide-surface-50">
              {filtered.map((item: any, i: number) => {
                const st = ORDER_STATUS_MAP[item.order?.status] || { label: item.order?.status || '—', cls: 'bg-surface-100 text-surface-600 border-surface-200' }
                return (
                  <div key={i} className="px-5 py-4 hover:bg-surface-50/50 transition-colors">
                    <div className="flex items-start gap-4">
                      {/* Product image */}
                      <div className="w-14 h-14 rounded-xl bg-surface-100 overflow-hidden flex-shrink-0">
                        {item.product?.images?.[0] ? (
                          <img src={item.product.images[0].image_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package size={18} className="text-surface-300" />
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm font-semibold text-surface-900 truncate">{item.product?.name}</p>
                            <p className="text-xs text-surface-500 mt-0.5">
                              {formatCurrency(item.product?.price)} × {item.amount} dona =
                              <span className="font-semibold text-accent-600 ml-1">
                                {formatCurrency(Number(item.product?.price) * item.amount)}
                              </span>
                            </p>
                          </div>
                          <Badge label={st.label} className={st.cls} />
                        </div>
                        <div className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-1.5 text-xs text-surface-500">
                            <User size={12} />
                            {item.order?.customer?.full_name || '—'}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-surface-500">
                            <Phone size={12} />
                            {item.order?.customer?.phone_number || '—'}
                          </div>
                          <span className="text-xs text-surface-400 font-mono ml-auto">
                            #{String(item.order?.id)} · {item.order?.date ? formatDateTime(item.order.date) : ''}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}