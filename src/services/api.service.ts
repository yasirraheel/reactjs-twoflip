import api from '../lib/api'

export interface Product {
  id: number
  name: string
  slug: string
  description: string
  price: number
  original_price: number
  image: string
  images: string[]
  category_id: number
  rating: number
  reviews_count: number
  stock: number
  sold: number
  discount_percentage: number
}

export interface Category {
  id: number
  name: string
  slug: string
  icon: string
  image: string
  product_count: number
}

export interface CartItem {
  id: number
  product_id: number
  product: Product
  quantity: number
  price: number
}

export interface Order {
  id: number
  order_number: string
  status: string
  total: number
  items: CartItem[]
  created_at: string
}

// Products API
export const productService = {
  // Get all products with pagination
  getAll: async (page = 1, limit = 20, filters?: any) => {
    const params = { page, limit, ...filters }
    const response = await api.get('/products', { params })
    return response.data
  },

  // Get product by ID or slug
  getById: async (id: string | number) => {
    const response = await api.get(`/products/${id}`)
    return response.data
  },

  // Get featured products
  getFeatured: async (limit = 10) => {
    const response = await api.get('/products/featured', { params: { limit } })
    return response.data
  },

  // Get flash deals
  getFlashDeals: async (limit = 10) => {
    const response = await api.get('/products/flash-deals', { params: { limit } })
    return response.data
  },

  // Search products
  search: async (query: string, page = 1) => {
    const response = await api.get('/products/search', { 
      params: { q: query, page } 
    })
    return response.data
  },

  // Get products by category
  getByCategory: async (categoryId: number | string, page = 1) => {
    const response = await api.get(`/products/category/${categoryId}`, { 
      params: { page } 
    })
    return response.data
  },
}

// Categories API
export const categoryService = {
  // Get all categories
  getAll: async () => {
    const response = await api.get('/categories')
    return response.data
  },

  // Get category by ID or slug
  getById: async (id: string | number) => {
    const response = await api.get(`/categories/${id}`)
    return response.data
  },
}

// Cart API
export const cartService = {
  // Get user cart
  getCart: async () => {
    const response = await api.get('/cart')
    return response.data
  },

  // Add item to cart
  addItem: async (productId: number, quantity = 1) => {
    const response = await api.post('/cart/items', { 
      product_id: productId, 
      quantity 
    })
    return response.data
  },

  // Update cart item quantity
  updateItem: async (itemId: number, quantity: number) => {
    const response = await api.put(`/cart/items/${itemId}`, { quantity })
    return response.data
  },

  // Remove item from cart
  removeItem: async (itemId: number) => {
    const response = await api.delete(`/cart/items/${itemId}`)
    return response.data
  },

  // Clear cart
  clear: async () => {
    const response = await api.delete('/cart')
    return response.data
  },
}

// Orders API
export const orderService = {
  // Get user orders
  getAll: async (page = 1) => {
    const response = await api.get('/orders', { params: { page } })
    return response.data
  },

  // Get order by ID
  getById: async (id: string | number) => {
    const response = await api.get(`/orders/${id}`)
    return response.data
  },

  // Create order from cart
  create: async (data: any) => {
    const response = await api.post('/orders', data)
    return response.data
  },

  // Cancel order
  cancel: async (id: string | number) => {
    const response = await api.post(`/orders/${id}/cancel`)
    return response.data
  },
}

// Auth API
export const authService = {
  // Login
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password })
    if (response.data.token) {
      localStorage.setItem('token', response.data.token)
    }
    return response.data
  },

  // Register
  register: async (data: any) => {
    const response = await api.post('/auth/register', data)
    if (response.data.token) {
      localStorage.setItem('token', response.data.token)
    }
    return response.data
  },

  // Logout
  logout: async () => {
    const response = await api.post('/auth/logout')
    localStorage.removeItem('token')
    return response.data
  },

  // Get current user
  me: async () => {
    const response = await api.get('/auth/me')
    return response.data
  },
}
