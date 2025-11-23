'use client'

import Image from 'next/image'

interface Product {
  id: number
  name: string
  price: number
  originalPrice: number
  image: string
  rating: number
  sold: number
}

export default function ProductCard({ product }: { product: Product }) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer">
      {/* Image Container */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        <div className="absolute top-2 left-2 bg-secondary-500 text-white text-xs font-bold px-2 py-1 rounded-md z-10">
          -{discount}%
        </div>
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200">
          <div className="text-6xl">📦</div>
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
      </div>

      {/* Product Info */}
      <div className="p-3">
        <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-xs">
                {i < Math.floor(product.rating) ? '★' : '☆'}
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.sold})</span>
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg font-bold text-secondary-500">
            ${product.price}
          </span>
          <span className="text-xs text-gray-400 line-through">
            ${product.originalPrice}
          </span>
        </div>

        {/* Sold Count */}
        <div className="text-xs text-gray-500">
          {product.sold.toLocaleString()} sold
        </div>
      </div>

      {/* Add to Cart Button (Hidden, shows on hover) */}
      <div className="px-3 pb-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="w-full bg-primary-500 text-white py-2 rounded-md hover:bg-primary-600 transition-colors text-sm font-medium">
          Add to Cart
        </button>
      </div>
    </div>
  )
}
