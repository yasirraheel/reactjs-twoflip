// Product Types
export interface Product {
  id: number
  name: string
  slug: string
  description: string
  price: number
  originalPrice: number
  original_price?: number
  image: string
  images?: string[]
  category_id?: number
  category?: Category
  rating: number
  reviews_count?: number
  stock?: number
  sold: number
  discount_percentage?: number
  created_at?: string
  updated_at?: string
}

// Category Types
export interface Category {
  id: number
  name: string
  slug: string
  icon?: string
  image?: string
  color?: string
  product_count?: number
  link?: string
}

// Cart Types
export interface CartItem {
  id: number
  product_id: number
  product: Product
  quantity: number
  price: number
}

export interface Cart {
  id: number
  items: CartItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
}

// Order Types
export interface Order {
  id: number
  order_number: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  items: OrderItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
  shipping_address: Address
  billing_address: Address
  payment_method: string
  payment_status: string
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: number
  product_id: number
  product: Product
  quantity: number
  price: number
  total: number
}

// Address Types
export interface Address {
  id?: number
  name: string
  phone: string
  email: string
  address_line1: string
  address_line2?: string
  city: string
  state: string
  postal_code: string
  country: string
}

// User Types
export interface User {
  id: number
  name: string
  email: string
  phone?: string
  avatar?: string
  email_verified_at?: string
  created_at: string
  updated_at: string
}

// Auth Types
export interface AuthResponse {
  token: string
  user: User
  expires_in?: number
}

export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterData {
  name: string
  email: string
  password: string
  password_confirmation: string
  phone?: string
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  message?: string
  data: T
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T = any> {
  data: T[]
  current_page: number
  per_page: number
  total: number
  last_page: number
  from: number
  to: number
  links: {
    first: string
    last: string
    prev: string | null
    next: string | null
  }
}

// Search Types
export interface SearchFilters {
  query?: string
  category_id?: number
  min_price?: number
  max_price?: number
  rating?: number
  sort_by?: 'price' | 'rating' | 'popular' | 'newest'
  sort_order?: 'asc' | 'desc'
}

// Review Types
export interface Review {
  id: number
  user: User
  product_id: number
  rating: number
  title?: string
  comment: string
  images?: string[]
  helpful_count: number
  verified_purchase: boolean
  created_at: string
  updated_at: string
}

// Wishlist Types
export interface WishlistItem {
  id: number
  product_id: number
  product: Product
  created_at: string
}
