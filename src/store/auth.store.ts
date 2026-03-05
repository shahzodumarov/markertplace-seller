import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SellerUser { id: string; email: string; company_name: string }
interface AuthState {
  token: string | null
  user: SellerUser | null
  setAuth: (token: string, user: SellerUser) => void
  logout: () => void
  isAuthenticated: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null, user: null,
      setAuth: (token, user) => { localStorage.setItem('seller_token', token); set({ token, user }) },
      logout: () => { localStorage.removeItem('seller_token'); set({ token: null, user: null }) },
      isAuthenticated: () => !!get().token,
    }),
    { name: 'seller-auth' }
  )
)
