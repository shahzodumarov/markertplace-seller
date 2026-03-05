import { useQuery } from '@tanstack/react-query'
import { ShoppingBag, ClipboardList, TrendingUp, Package, Loader2, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { StatCard } from '@/components/ui/StatCard'
import { Badge } from '@/components/ui/Badge'
import { sellerApi } from '@/services/api'
import { formatCurrency, formatDate, ORDER_STATUS_MAP } from '@/utils/helpers'
import { useAuthStore } from '@/store/auth.store'

export default function DashboardPage() {
  const { user } = useAuthStore()
  const { data: stats, isLoading: statsLoading } = useQuery({ queryKey: ['seller-stats'], queryFn: sellerApi.getStats })
  const { data: orders = [] } = useQuery({ queryKey: ['seller-orders'], queryFn: sellerApi.getOrders })

  const recentOrders = orders.slice(0, 6)

  return (
    <div className="flex-1">
      <Header
        title={`Xush kelibsiz, ${user?.company_name || 'Seller'}!`}
        subtitle="Bugungi holatingiz"
      />
      <div className="p-6 space-y-6">
        {statsLoading ? (
          <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-accent-500" /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard
              title="Jami mahsulotlar"
              value={stats?.total_products ?? 0}
              icon={<ShoppingBag size={18} />}
              iconBg="bg-blue-50 text-blue-500"
            />
            <StatCard
              title="Jami buyurtmalar"
              value={stats?.total_orders ?? 0}
              icon={<ClipboardList size={18} />}
              iconBg="bg-accent-50 text-accent-500"
            />
            <StatCard
              title="Umumiy daromad"
              value={formatCurrency(stats?.total_revenue ?? 0)}
              icon={<TrendingUp size={18} />}
              iconBg="bg-emerald-50 text-emerald-500"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent orders */}
          <div className="card">
            <div className="px-5 py-4 border-b border-surface-100 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-surface-900">So'nggi buyurtmalar</h2>
              <Link to="/orders" className="text-xs text-accent-500 font-medium hover:text-accent-600 flex items-center gap-1">
                Barchasi <ArrowUpRight size={12} />
              </Link>
            </div>
            <div className="divide-y divide-surface-50">
              {recentOrders.length === 0 ? (
                <p className="p-6 text-sm text-surface-400 text-center">Hali buyurtma yo'q</p>
              ) : recentOrders.map((item: any, i: number) => {
                const st = ORDER_STATUS_MAP[item.order?.status] || { label: item.order?.status, cls: '' }
                return (
                  <div key={i} className="px-5 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-surface-100 flex items-center justify-center flex-shrink-0">
                        <Package size={14} className="text-surface-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-surface-800 line-clamp-1">{item.product?.name}</p>
                        <p className="text-xs text-surface-400">{item.order?.customer?.full_name} · {item.amount} dona</p>
                      </div>
                    </div>
                    <Badge label={st.label} className={st.cls} />
                  </div>
                )
              })}
            </div>
          </div>


{/* Quick actions */}
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-surface-900 mb-4">Tezkor amallar</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { to: '/products', icon: ShoppingBag, label: "Mahsulot qo'shish", color: 'bg-blue-50 text-blue-600 hover:bg-blue-100' },
                { to: '/orders', icon: ClipboardList, label: "Buyurtmalarni ko'rish", color: 'bg-accent-50 text-accent-600 hover:bg-accent-100' },
                { to: '/profile', icon: Package, label: 'Profil sozlamalari', color: 'bg-purple-50 text-purple-600 hover:bg-purple-100' },
                { to: '/products', icon: TrendingUp, label: 'Statistika', color: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' },
              ].map(({ to, icon: Icon, label, color }) => (
                <Link key={label} to={to} className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-colors ${color}`}>
                  <Icon size={20} />
                  <span className="text-xs font-medium text-center">{label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}