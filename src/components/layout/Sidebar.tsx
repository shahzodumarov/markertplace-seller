import { NavLink, useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import { LayoutDashboard, ShoppingBag, ClipboardList, User, LogOut, Store, ChevronRight } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'

const nav = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
  { icon: ShoppingBag,     label: 'Mahsulotlarim', to: '/products' },
  { icon: ClipboardList,   label: 'Buyurtmalar', to: '/orders' },
  { icon: User,            label: 'Profil', to: '/profile' },
]

export function Sidebar() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  return (
    <aside className="w-60 min-h-screen bg-white border-r border-surface-100 flex flex-col shadow-sm">
      <div className="px-5 py-5 border-b border-surface-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center shadow-md shadow-accent-500/25">
            <Store size={17} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-surface-900 truncate max-w-32">{user?.company_name || 'Seller'}</p>
            <p className="text-xs text-surface-400 font-mono">Seller Panel</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {nav.map(({ icon: Icon, label, to }) => (
          <NavLink key={to} to={to} className={({ isActive }) =>
            clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group',
              isActive
                ? 'bg-accent-500 text-white shadow-sm shadow-accent-500/30'
                : 'text-surface-600 hover:text-surface-900 hover:bg-surface-50'
            )
          }>
            {({ isActive }) => (
              <>
                <Icon size={16} className={isActive ? 'text-white' : 'text-surface-400 group-hover:text-surface-600'} />
                <span className="flex-1">{label}</span>
                {isActive && <ChevronRight size={13} className="text-white/70" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 pb-4 border-t border-surface-100 pt-3">
        <div className="px-3 py-2.5 rounded-xl bg-surface-50 mb-2">
          <p className="text-xs font-medium text-surface-700 truncate">{user?.email}</p>
        </div>
        <button
          onClick={() => { logout(); navigate('/login') }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-surface-400 hover:text-red-500 hover:bg-red-50 transition-colors"
        >
          <LogOut size={15} />
          Chiqish
        </button>
      </div>
    </aside>
  )
}