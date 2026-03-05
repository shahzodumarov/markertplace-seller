import axios from 'axios'
import toast from 'react-hot-toast'

const api = axios.create({ baseURL: '/api/v1' })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('seller_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const msg = error.response?.data?.message || 'Xato yuz berdi'
    if (error.response?.status === 401) {
      localStorage.removeItem('seller_token')
      window.location.href = '/login'
    }
    toast.error(Array.isArray(msg) ? msg[0] : msg)
    return Promise.reject(error)
  }
)

export default api

export const authApi = {
  register: (data: any) => api.post('/auth/seller/register', data).then(r => r.data),
  login: (data: { email: string; password: string }) => api.post('/auth/seller/login', data).then(r => r.data),
}
export const sellerApi = {
  getProfile: () => api.get('/sellers/profile').then(r => r.data),
  updateProfile: (data: any) => api.put('/sellers/profile', data).then(r => r.data),
  getStats: () => api.get('/sellers/stats').then(r => r.data),
  getOrders: () => api.get('/sellers/orders').then(r => r.data),
}
export const productApi = {
  getAll: () => api.get('/products/my').then(r => r.data),
  create: (data: any) => api.post('/products', data).then(r => r.data),
  update: (id: number, data: any) => api.put(`/products/${id}`, data).then(r => r.data),
  delete: (id: number) => api.delete(`/products/${id}`).then(r => r.data),
  addImage: (id: number, file: File) => {
    const form = new FormData()
    form.append('image', file)
    return api.post(`/products/${id}/images`, form, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data)
  },
  removeImage: (imageId: number) => api.delete(`/products/images/${imageId}`).then(r => r.data),
}
export const categoryApi = {
  getAll: () => api.get('/categories').then(r => r.data),
}
