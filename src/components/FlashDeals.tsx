'use client'

import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'

export default function FlashDeals() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 34,
    seconds: 56
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const products = [
    { id: 1, name: 'Wireless Earbuds Pro', price: 29.99, originalPrice: 99.99, image: '/products/earbuds.jpg', rating: 4.5, sold: 2543 },
    { id: 2, name: 'Smart Watch Ultra', price: 49.99, originalPrice: 199.99, image: '/products/watch.jpg', rating: 4.7, sold: 1829 },
    { id: 3, name: 'Portable Charger 20000mAh', price: 19.99, originalPrice: 59.99, image: '/products/charger.jpg', rating: 4.6, sold: 3421 },
    { id: 4, name: 'Bluetooth Speaker', price: 24.99, originalPrice: 79.99, image: '/products/speaker.jpg', rating: 4.4, sold: 1654 },
    { id: 5, name: 'Phone Camera Lens Kit', price: 15.99, originalPrice: 49.99, image: '/products/lens.jpg', rating: 4.3, sold: 987 },
  ]

  return (
    <section className="bg-white py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              ⚡ Flash Deals
            </h2>
            <div className="flex gap-2">
              <div className="bg-secondary-500 text-white px-3 py-1 rounded-md font-bold">
                {String(timeLeft.hours).padStart(2, '0')}
              </div>
              <div className="text-2xl font-bold">:</div>
              <div className="bg-secondary-500 text-white px-3 py-1 rounded-md font-bold">
                {String(timeLeft.minutes).padStart(2, '0')}
              </div>
              <div className="text-2xl font-bold">:</div>
              <div className="bg-secondary-500 text-white px-3 py-1 rounded-md font-bold">
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
            </div>
          </div>
          <button className="text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-1">
            View All
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
