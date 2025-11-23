'use client'

import ProductCard from './ProductCard'

export default function FeaturedProducts() {
  const products = [
    { id: 6, name: 'Gaming Keyboard RGB', price: 39.99, originalPrice: 129.99, image: '/products/keyboard.jpg', rating: 4.8, sold: 5421 },
    { id: 7, name: 'HD Webcam 1080p', price: 34.99, originalPrice: 99.99, image: '/products/webcam.jpg', rating: 4.5, sold: 2876 },
    { id: 8, name: 'Wireless Mouse', price: 12.99, originalPrice: 39.99, image: '/products/mouse.jpg', rating: 4.6, sold: 8234 },
    { id: 9, name: 'USB-C Hub 7-in-1', price: 29.99, originalPrice: 79.99, image: '/products/hub.jpg', rating: 4.7, sold: 1543 },
    { id: 10, name: 'LED Desk Lamp', price: 24.99, originalPrice: 69.99, image: '/products/lamp.jpg', rating: 4.4, sold: 3298 },
    { id: 11, name: 'Phone Stand Holder', price: 9.99, originalPrice: 29.99, image: '/products/stand.jpg', rating: 4.3, sold: 6754 },
    { id: 12, name: 'Cable Organizer Set', price: 14.99, originalPrice: 39.99, image: '/products/organizer.jpg', rating: 4.5, sold: 4521 },
    { id: 13, name: 'Laptop Cooling Pad', price: 19.99, originalPrice: 59.99, image: '/products/cooling.jpg', rating: 4.6, sold: 2109 },
    { id: 14, name: 'Screen Protector Kit', price: 7.99, originalPrice: 24.99, image: '/products/protector.jpg', rating: 4.2, sold: 9876 },
    { id: 15, name: 'Travel Adapter Universal', price: 16.99, originalPrice: 49.99, image: '/products/adapter.jpg', rating: 4.7, sold: 3654 },
  ]

  return (
    <section className="bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Featured Products
          </h2>
          <button className="text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-1">
            View All
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
