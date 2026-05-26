import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor to automatically attach authorization token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

export const authAPI = {
  register: (fullName, email, password) => API.post('/auth/register', { fullName, email, password }),
  login: (email, password) => API.post('/auth/login', { email, password }),
  getMe: () => API.get('/auth/me')
}

export const reservationAPI = {
  create: (bookingData) => API.post('/reservations', bookingData),
  getAll: () => API.get('/reservations')
}

export const menuAPI = {
  getMenu: () => API.get('/menu')
}

export const orderAPI = {
  createOrder: (items, totalAmount) => API.post('/orders', { items, totalAmount }),
  getOrders: () => API.get('/orders')
}

export default API
